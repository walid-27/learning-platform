#!/usr/bin/env node
/**
 * Finds the Google Drive link of every file in ./drive/ and writes them to
 * scripts/drive-links.json, so the site can open files from Google Drive instead of
 * shipping its own copy.
 *
 *   npm run drive-links
 *
 * It reads the public Google Drive folder (no account needed) folder by folder and
 * matches each Drive file to a file in ./drive/ by folder, name and size. Files that
 * are only in ./drive/ (not on Google Drive) keep being served by the site itself.
 * Run it again after adding files to the Google Drive folder.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DRIVE = path.join(ROOT, 'drive');
const OUT = path.join(ROOT, 'scripts', 'drive-links.json');
const ROOT_FOLDER = '16JZRZkhWAPvzM1_g8iPvSqJj_nyjvcq0'; // "Semestre 5 < SI >"
/**
 * Other public folders whose files keep their original names and layout ("S5": 1GL, 2PL…).
 * A file of ./drive/ that is not in ROOT_FOLDER is looked up here by content:
 * same size, then the same bytes.
 */
const EXTRA_FOLDERS = ['1Qwt7obVNA5NkEFKookA0EA8Ml94LF_7W']; // "S5"
const FOLDER_MIME = 'application/vnd.google-apps.folder';

/** Same comparison key on both sides: Drive writes "Compilation < ABBAS >", ./drive/ "Compilation (ABBAS)". */
const key = s =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[<(]/g, '(').replace(/[>)]/g, ')').replace(/[’`]/g, "'")
    .replace(/[\\/:*?"|]/g, '-').replace(/_/g, "'")
    .replace(/\s+/g, ' ').replace(/\s*([()])\s*/g, '$1').trim();

const decode = s =>
  s.replace(/\\\\u([0-9a-f]{4})/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\\u([0-9a-f]{4})/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\\x([0-9a-f]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\\\//g, '/').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

async function list(folderId) {
  const res = await fetch(`https://drive.google.com/drive/folders/${folderId}`, { headers: { 'User-Agent': 'Mozilla/5.0', 'Accept-Language': 'fr' } });
  if (!res.ok) throw new Error(`Google Drive answered ${res.status} for folder ${folderId}`);
  const html = await res.text();
  // Entries look like: \x22<id>\x22,\x5b\x22<parent>\x22\x5d,\x22<name>\x22,\x22<mime>\x22,…,<size>,\x5b\x5b1,
  const re = /\\x22([\w-]{20,})\\x22,\\x5b\\x22([\w-]{20,})\\x22\\x5d,\\x22(.*?)\\x22,\\x22(.*?)\\x22,(.*?)\\x5b\\x5b1,/g;
  const out = new Map();
  for (const m of html.matchAll(re)) {
    if (m[2] !== folderId) continue;
    const nums = m[5].split(',');
    const size = Number(nums[nums.length - 2]);
    out.set(m[1], { id: m[1], name: decode(m[3]), mime: decode(m[4]), size: Number.isFinite(size) ? size : null });
  }
  return [...out.values()];
}

async function crawl(folderId, prefix = [], acc = []) {
  for (const e of await list(folderId)) {
    if (e.mime === FOLDER_MIME) await crawl(e.id, [...prefix, e.name], acc);
    else acc.push({ ...e, path: [...prefix, e.name] });
  }
  return acc;
}

const walk = dir =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));

const remote = await crawl(ROOT_FOLDER);
const local = walk(DRIVE).map(abs => ({ rel: path.relative(DRIVE, abs).split(path.sep).join('/'), size: fs.statSync(abs).size }));

const links = {};
const unmatched = [];
for (const f of local) {
  const parts = f.rel.split('/');
  const dir = parts.slice(0, -1).map(key).join('/');
  const base = key(parts.at(-1));
  const candidates = remote.filter(r => r.path.slice(0, -1).map(key).join('/') === dir);
  const hit =
    candidates.find(r => key(r.name) === base && (r.size == null || r.size === f.size)) ??
    candidates.find(r => r.size === f.size && path.extname(r.name).toLowerCase() === path.extname(f.rel).toLowerCase()) ??
    // Folder spelled differently ("2020->2023" on Drive, "2020-_2023" on disk): same name and size anywhere.
    (r => (r.length === 1 ? r[0] : undefined))(remote.filter(r => key(r.name) === base && r.size === f.size));
  if (hit) links[f.rel] = hit.id;
  else unmatched.push(f.rel);
}

// Files only found in an extra folder: same size, then the very same bytes.
const sha1 = buf => crypto.createHash('sha1').update(buf).digest('hex');
const extra = (await Promise.all(EXTRA_FOLDERS.map(id => crawl(id)))).flat();
for (const rel of [...unmatched]) {
  const buf = fs.readFileSync(path.join(DRIVE, ...rel.split('/')));
  for (const r of extra.filter(r => r.size === buf.length)) {
    const res = await fetch(`https://drive.usercontent.google.com/download?id=${r.id}&export=download`);
    if (res.ok && sha1(Buffer.from(await res.arrayBuffer())) === sha1(buf)) {
      links[rel] = r.id;
      unmatched.splice(unmatched.indexOf(rel), 1);
      break;
    }
  }
}

fs.writeFileSync(OUT, JSON.stringify({ folder: ROOT_FOLDER, files: links }, null, 1) + '\n');
console.log(`✔ ${Object.keys(links).length} of ${local.length} files found on Google Drive (${remote.length} files there)`);
if (unmatched.length) console.log(`  ${unmatched.length} file(s) only in ./drive/, served by the site:\n   ` + unmatched.join('\n   '));
