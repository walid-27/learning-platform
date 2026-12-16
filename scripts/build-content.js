#!/usr/bin/env node
/**
 * Reads ./drive/ and generates:
 *   - src/data/content.json   (modules -> files, with category, type, size, url)
 *   - public/materials/...    (a copy of every file, with URL-safe names)
 *
 * Run it again any time files are added, renamed or removed in ./drive/:
 *   npm run content
 *
 * Layout expected in ./drive/ (the same as the Google Drive folder):
 *   drive/<Module (Teacher)>/<Cours | TD | TP | Tests | Examens | ...>/<files>
 *   drive/<loose files>  -> not published (timetables, plannings…)
 * No module file is ever dropped: anything that can't be classified goes to "autres".
 *
 * Files that are also in the public Google Drive folder (scripts/drive-links.json, made
 * by `npm run drive-links`) are opened from Google Drive and not copied into the site.
 * Set LOCAL_FILES=1 to copy every file into the site anyway.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DRIVE = path.join(ROOT, 'drive');
const OUT_JSON = path.join(ROOT, 'src', 'data', 'content.json');
const OUT_SUMMARIES = path.join(ROOT, 'src', 'data', 'summaries.json');
const SUMMARIES = path.join(ROOT, 'summaries');
const MATERIALS = path.join(ROOT, 'public', 'materials');
const CONFIG = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', 'modules.config.json'), 'utf8'));
const LINKS_FILE = path.join(ROOT, 'scripts', 'drive-links.json');
const DRIVE_LINKS = fs.existsSync(LINKS_FILE) ? JSON.parse(fs.readFileSync(LINKS_FILE, 'utf8')).files : {};
const SELF_HOST_ALL = process.env.LOCAL_FILES === '1';

const IGNORED = new Set(['desktop.ini', '.ds_store', 'thumbs.db']);
const COLORS = ['violet', 'sky', 'emerald', 'rose', 'amber', 'teal', 'orange', 'fuchsia'];

// ---------- helpers ----------
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim();
const slug = s => norm(s).replace(/['"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'x';
const hash = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8);
const collator = new Intl.Collator('fr', { numeric: true, sensitivity: 'base' });

const TYPES = {
  pdf: ['pdf'],
  image: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'],
  code: ['lex', 'l', 'y', 'java', 'c', 'h', 'cpp', 'py', 'js', 'ts', 'sql', 'txt', 'md', 'html', 'css', 'json', 'xml', 'sh'],
  doc: ['doc', 'docx', 'odt', 'rtf'],
  sheet: ['xls', 'xlsx', 'ods', 'csv'],
  slides: ['ppt', 'pptx', 'odp'],
  video: ['mp4', 'webm', 'mov', 'mkv'],
  archive: ['zip', 'rar', '7z'],
};
const fileType = ext => Object.keys(TYPES).find(t => TYPES[t].includes(ext)) ?? 'other';

/** Category from one folder or file name. Returns null if nothing matches. */
function categoryOf(name) {
  const n = norm(name).replace(/^solutions?\s*(d')?\s*/, '');
  if (/^(td\s*(&|et|-|\/)\s*tp|tp\s*(&|et|-|\/)\s*td)/.test(n)) return 'mixed';
  if (/^(cours|chapitre|chapter|lecture|chap\b)/.test(n)) return 'cours';
  if (/^(test|interro|evaluation|controle)/.test(n)) return 'tests';
  if (/^(exam|rattrapage|ratt\b|emd|partiel)/.test(n)) return 'examens';
  if (/^(tp|lab|travaux pratiques)/.test(n)) return 'tp';
  if (/^(td|tutorial|serie|exercice|travaux diriges)/.test(n)) return 'td';
  if (/^(resume|ressource|resource|expose|projet|project|homework|summary|support|livre|book)/.test(n)) return 'ressources';
  return null;
}

/** Category for a file inside a module: first matching folder (top-down), else the file name. */
function categorize(folders, fileName) {
  for (const f of folders) {
    const c = categoryOf(f);
    if (c === 'mixed') return /^(solutions?\s*)?tp\s*\d*/i.test(norm(fileName)) ? 'tp' : 'td';
    if (c) return c;
  }
  return categoryOf(fileName) ?? 'autres';
}

function parseTitle(base) {
  // Restore years that were saved as 2023-2024 (Windows forbids '/')
  const title = base.replace(/\b(\d{4})-(\d{4})\b/g, '$1/$2');
  const bracket = title.match(/\[([^\]]+)\]/);
  const heading = title.replace(/\s*\[[^\]]*\]\s*/g, ' ').replace(/\s+/g, ' ').trim();
  const year = title.match(/\b(\d{4})\/(\d{4})\b/);
  const groups = title.match(/\((G[\d+\s]+)\)/i);
  const n = norm(title);
  const solution = /^solutions?\b/.test(n) ? 'only' : /\+\s*solution|corrig/.test(n) ? 'included' : 'none';
  return {
    title,
    heading,
    subtitle: bracket ? bracket[1].trim() : undefined,
    year: year ? `${year[1]}/${year[2]}` : undefined,
    groups: groups ? groups[1].replace(/\s+/g, '') : undefined,
    solution,
  };
}

/**
 * Keys used to link a solution to the exercise it solves.
 * Series and TPs link by number ("Solutions Séries 1+2" solves Série 1 and Série 2).
 * Everything else links by name ("Solution Test 1" solves "Test 1").
 * A tag in brackets must match ("[ISIL]" is not "[ING]"), but a solution with no tag
 * solves the tagged subject too.
 */
function linkKeys(title, isSolution) {
  const n = norm(title).replace(/\b(\d{4})\/(\d{4})\b/g, '$1-$2');
  const keys = new Set();
  const serie = n.match(/series?\s*(\d+(?:\s*\+\s*\d+)*)/);
  if (serie) serie[1].split('+').forEach(x => keys.add(`serie:${x.trim()}`));
  const tp = n.match(/\btp\s*(\d+)/);
  if (tp) keys.add(`tp:${tp[1]}`);
  if (!keys.size) {
    const stem = n
      .replace(/^solutions?\s*(d')?\s*/, '')
      .replace(/\s*\+\s*solution.*$/, '')
      .replace(/\s+/g, ' ')
      .trim();
    keys.add(`stem:${stem}`);
    if (!isSolution) keys.add(`stem:${stem.replace(/\s*\[[^\]]*\]/g, '').trim()}`);
  }
  return [...keys];
}

/** A folder named after an academic year ("2026-2027") holds that year's version of the documents. */
const YEAR_FOLDER = /^(\d{4})-(\d{4})$/;
const yearFolderOf = folders => folders.find(f => YEAR_FOLDER.test(f.trim()))?.trim().replace('-', '/');

const isSolutionFolder = f => /^solutions?\b/.test(norm(f)) || /\bsolutions?$/.test(norm(f));

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED.has(e.name.toLowerCase()) || e.name.startsWith('~$')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.isFile()) out.push(p);
  }
  return out;
}

function moduleMeta(folderName, index) {
  const m = folderName.match(/^(.*?)\s*[(<]\s*([^)>]+?)\s*[)>]\s*$/);
  const name = (m ? m[1] : folderName).trim();
  const teacher = m ? m[2].trim() : undefined;
  const key = Object.keys(CONFIG).find(k => k !== '_comment' && norm(name).startsWith(norm(k)));
  const cfg = key ? CONFIG[key] : {};
  return {
    id: slug(name),
    name,
    teacher: teacher ? teacher.charAt(0).toUpperCase() + teacher.slice(1).toLowerCase() : undefined,
    description: cfg.description ?? `Supports de cours, TD, TP et examens du module ${name}.`,
    icon: cfg.icon ?? 'book-open',
    color: cfg.color ?? COLORS[index % COLORS.length],
  };
}

const CATEGORY_ORDER = ['cours', 'td', 'tp', 'tests', 'examens', 'ressources', 'autres'];

/** Order files the way a student studies them; put each solution right after its exercise. */
function orderFiles(files) {
  const ordered = [];
  for (const cat of CATEGORY_ORDER) {
    // This year's documents first, then the older ones.
    for (const current of [true, false]) ordered.push(...orderCategory(files.filter(f => f.category === cat && f.current === current), cat));
  }
  return ordered;
}

/** Order one category: newest exams first, chapters/series in order, each solution right after its exercise. */
function orderCategory(inCat, cat) {
  const ordered = [];
  const newestFirst = cat === 'examens' || cat === 'tests';
  const cmp = (a, b) => {
    if (newestFirst && a.year !== b.year) return (b.year ?? '0').localeCompare(a.year ?? '0');
    return collator.compare(a.title, b.title);
  };
  const subjects = inCat.filter(f => f.solution !== 'only').sort(cmp);
  const solutions = inCat.filter(f => f.solution === 'only').sort(cmp);
  const placed = new Set();
  for (const s of subjects) {
    ordered.push(s);
    for (const sol of solutions) {
      if (!placed.has(sol.id) && s.solutionIds.includes(sol.id)) { ordered.push(sol); placed.add(sol.id); }
    }
  }
  ordered.push(...solutions.filter(s => !placed.has(s.id)));
  return ordered;
}

// ---------- main ----------
if (!fs.existsSync(DRIVE)) {
  console.error(`✖ Folder not found: ${DRIVE}\n  Put the course files in ./drive/ first.`);
  process.exit(1);
}

const entries = fs.readdirSync(DRIVE, { withFileTypes: true }).filter(e => !IGNORED.has(e.name.toLowerCase()));
const moduleDirs = entries.filter(e => e.isDirectory()).map(e => e.name).sort(collator.compare);

// The current academic year is the most recent year folder found in drive/ (e.g. "2026-2027").
const CURRENT_YEAR = walk(DRIVE)
  .flatMap(p => path.relative(DRIVE, path.dirname(p)).split(path.sep))
  .filter(f => YEAR_FOLDER.test(f.trim()))
  .map(f => f.trim().replace('-', '/'))
  .sort()
  .pop();

const modules = [];
const usedPaths = new Set();
const copies = [];

function makeFile(abs, mod, folders, category) {
  const rel = path.relative(DRIVE, abs).split(path.sep).join('/');
  const ext = path.extname(abs).slice(1).toLowerCase();
  const base = path.basename(abs, path.extname(abs));
  const info = parseTitle(base);
  const stat = fs.statSync(abs);
  // Files in a year folder ("TD/2026-2027/…") belong to that year's edition of the module.
  const edition = yearFolderOf(folders);
  if (edition && !info.year) info.year = edition;

  // Files inside a "Solutions" folder are solutions even if their name doesn't say so
  // (e.g. the Java files in "TD Solutions/Solution Série 2/").
  let keys = linkKeys(info.title, info.solution === 'only');
  const solFolder = [...folders].reverse().find(isSolutionFolder);
  if (solFolder && info.solution === 'none') {
    info.solution = 'only';
    const folderKeys = linkKeys(solFolder, true).filter(k => !k.startsWith('stem:'));
    keys = folderKeys.length ? folderKeys : linkKeys(info.title, true);
  }

  let urlPath = ['materials', mod.id, ...folders.map(slug), `${slug(base)}${ext ? '.' + ext : ''}`].join('/');
  if (usedPaths.has(urlPath)) urlPath = urlPath.replace(/(\.[a-z0-9]+)?$/, `-${hash(rel)}$1`);
  usedPaths.add(urlPath);
  const driveId = DRIVE_LINKS[rel];
  // Code files (.lex, .java…) are tiny text that Google Drive can't preview: the site serves them itself.
  const hosted = SELF_HOST_ALL || !driveId || fileType(ext) === 'code';
  if (hosted) copies.push({ from: abs, to: path.join(ROOT, 'public', ...urlPath.split('/')), size: stat.size, mtime: stat.mtimeMs });

  return {
    id: `${mod.id}-${hash(rel)}`,
    moduleId: mod.id,
    ...info,
    fileName: path.basename(abs),
    ext,
    type: fileType(ext),
    size: stat.size,
    url: urlPath,
    driveId,
    hosted,
    folder: folders.join(' / '),
    category,
    solutionIds: [],
    exerciseIds: [],
    edition,
    current: !!edition && edition === CURRENT_YEAR,
    _keys: keys,
  };
}

moduleDirs.forEach((dirName, i) => {
  const meta = moduleMeta(dirName, i);
  const files = walk(path.join(DRIVE, dirName)).map(abs => {
    const folders = path.relative(path.join(DRIVE, dirName), path.dirname(abs)).split(path.sep).filter(Boolean);
    return makeFile(abs, meta, folders, categorize(folders, path.basename(abs)));
  });

  // Link solutions <-> exercises in the same category (TD and TP count as one: "Solution Série 1 & TP1")
  const scope = c => (c === 'td' || c === 'tp' ? 'td-tp' : c);
  for (const sol of files.filter(f => f.solution === 'only')) {
    // A solution only solves exercises of the same edition: last year's "Solution Série 3"
    // does not solve this year's Série 3, which may be a different sheet.
    for (const ex of files.filter(f => f.solution !== 'only' && scope(f.category) === scope(sol.category) && f.edition === sol.edition)) {
      if (ex._keys.some(k => sol._keys.includes(k))) {
        ex.solutionIds.push(sol.id);
        sol.exerciseIds.push(ex.id);
      }
    }
  }
  modules.push({ ...meta, kind: 'module', files: orderFiles(files) });
});


// ---------- chapter summaries (summaries/<module>/<n>-<name>.md) ----------
/**
 * Each summary is a Markdown file with a small header:
 *   ---
 *   title: Chapitre 2 · Analyse lexicale
 *   chapter: Cours/Chapitre 2 [Analyse Lexical].pdf    <- file(s) it summarizes, inside the module folder (";" between several)
 *   ---
 * The folder name is the module id (e.g. summaries/compilation/).
 */
const summaryBodies = {};
let summaryCount = 0;
const summaryProblems = [];
if (fs.existsSync(SUMMARIES)) {
  for (const dir of fs.readdirSync(SUMMARIES, { withFileTypes: true }).filter(e => e.isDirectory())) {
    const mod = modules.find(m => m.id === dir.name);
    if (!mod) { summaryProblems.push(`summaries/${dir.name}/: no module with this id`); continue; }
    const modDir = moduleDirs.find(d => moduleMeta(d, 0).id === mod.id);
    mod.summaries = [];
    for (const name of fs.readdirSync(path.join(SUMMARIES, dir.name)).filter(n => n.endsWith('.md')).sort(collator.compare)) {
      const text = fs.readFileSync(path.join(SUMMARIES, dir.name, name), 'utf8').replace(/\r\n/g, '\n');
      const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
      const meta = Object.fromEntries((m?.[1] ?? '').split('\n').map(l => l.match(/^(\w+):\s*(.*)$/)).filter(Boolean).map(x => [x[1], x[2].trim()]));
      const id = `${mod.id}-${slug(name.replace(/\.md$/, ''))}`;
      // "chapter:" may list several files separated by ";" (e.g. the French and English versions).
      // The first one is the chapter shown on the summary page; all of them link to the summary.
      let chapterId;
      for (const ch of (meta.chapter ?? '').split(';').map(x => x.trim()).filter(Boolean)) {
        const f = mod.files.find(f => f.id === `${mod.id}-${hash(`${modDir}/${ch}`)}`);
        if (!f) { summaryProblems.push(`${dir.name}/${name}: chapter not found: ${ch}`); continue; }
        chapterId ??= f.id;
        f.summaryId ??= id; // a file shared by several summaries links to the first one
      }
      const body = text.slice(m ? m[0].length : 0).trim();
      mod.summaries.push({ id, moduleId: mod.id, title: meta.title ?? name, chapterId, minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)) });
      summaryBodies[id] = body;
      summaryCount++;
    }
  }
}
fs.writeFileSync(OUT_SUMMARIES, JSON.stringify(summaryBodies));

// ---------- copy files to public/materials (only what changed) ----------
let copied = 0;
for (const c of copies) {
  const st = fs.existsSync(c.to) ? fs.statSync(c.to) : null;
  if (st && st.size === c.size && st.mtimeMs >= c.mtime) continue;
  fs.mkdirSync(path.dirname(c.to), { recursive: true });
  fs.copyFileSync(c.from, c.to);
  copied++;
}
// remove files that are no longer in ./drive/
let removed = 0;
const wanted = new Set(copies.map(c => path.resolve(c.to)));
const prune = dir => {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { prune(p); if (!fs.readdirSync(p).length) fs.rmdirSync(p); }
    else if (!wanted.has(path.resolve(p))) { fs.unlinkSync(p); removed++; }
  }
};
prune(MATERIALS);

// ---------- write JSON ----------
const strip = f => { const { _keys, edition, ...rest } = f; return rest; };
const all = modules;
const content = {
  generatedAt: new Date().toISOString(),
  currentYear: CURRENT_YEAR,
  modules: modules.map(m => ({ ...m, summaries: m.summaries ?? [], files: m.files.map(strip) })),
};
fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
fs.writeFileSync(OUT_JSON, JSON.stringify(content, null, 1));

// ---------- report ----------
const total = all.reduce((n, m) => n + m.files.length, 0);
const onDrive = all.reduce((n, m) => n + m.files.filter(f => !f.hosted).length, 0);
console.log(`✔ ${modules.length} modules, ${total} files: ${onDrive} opened from Google Drive, ${total - onDrive} served by the site  (copied ${copied}, removed ${removed})\n`);
for (const m of all) {
  const counts = CATEGORY_ORDER.map(c => [c, m.files.filter(f => f.category === c).length]).filter(([, n]) => n);
  const fresh = m.files.filter(f => f.current).length;
  console.log(`  ${m.name.padEnd(34)} ${String(m.files.length).padStart(3)}  ${counts.map(([c, n]) => `${c}:${n}`).join('  ')}${fresh ? `  (${CURRENT_YEAR}: ${fresh})` : ''}`);
}
console.log(`\n  ${summaryCount} chapter summaries`);
for (const p of summaryProblems) console.log(`  ⚠ ${p}`);
const others = all.flatMap(m => m.files.filter(f => f.category === 'autres'));
if (others.length) console.log(`\n  ⚠ ${others.length} file(s) in "autres":`, others.map(f => f.fileName).join(', '));
