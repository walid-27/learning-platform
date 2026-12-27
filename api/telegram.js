/**
 * Telegram bot -> website.
 *
 * A student sends a file to the bot in a private chat and picks module / category / year.
 * An admin approves it, the file is committed to drive/ on GitHub, and Vercel redeploys the site.
 * Admins send /gerer to delete, rename or move the files that are on the site.
 *
 * Environment variables (Vercel > Settings > Environment Variables):
 *   TELEGRAM_BOT_TOKEN     token given by @BotFather
 *   GITHUB_TOKEN           fine-grained token, this repository only, "Contents: Read and write"
 *   TELEGRAM_ADMIN_IDS     Telegram ids that approve files, separated by commas (send /id to the bot)
 *   TELEGRAM_AUTO_PUBLISH  optional: "1" publishes everybody's files without approval
 *
 * After deploying, open /api/telegram?setup=1 once to connect the bot to the site and set its command menu.
 */
import crypto from 'node:crypto';

const SITE = 'https://learning-platform-s5.vercel.app';
const REPO = 'walid-27/learning-platform';
const BRANCH = 'main';
const MAX_SIZE = 20 * 1024 * 1024; // a Telegram bot cannot download more than 20 MB

const BOT = process.env.TELEGRAM_BOT_TOKEN ?? '';
const GH = process.env.GITHUB_TOKEN ?? '';
const ADMINS = (process.env.TELEGRAM_ADMIN_IDS ?? '').split(',').map(s => s.trim()).filter(Boolean);
const AUTO_PUBLISH = process.env.TELEGRAM_AUTO_PUBLISH === '1';
// Telegram sends this back with each update, which proves that the request comes from Telegram.
const SECRET = crypto.createHash('sha256').update(`webhook:${BOT}`).digest('hex');

// html, svg and js are left out on purpose: they could run code on the site's domain.
const ALLOWED = new Set(
  'pdf jpg jpeg png gif webp doc docx odt rtf xls xlsx ods csv ppt pptx odp zip rar 7z lex l y java c h cpp py sql txt md'.split(' '),
);

const CATEGORIES = {
  cours: { label: '📘 Cours', folder: 'Cours', match: /^(cours|chapitre)/ },
  td: { label: '✏️ TD', folder: 'TD', match: /^td/ },
  tp: { label: '💻 TP', folder: 'TP', match: /^(tp|td\s*&\s*tp)/ },
  tests: { label: '📝 Tests', folder: 'Tests', match: /^test/ },
  examens: { label: '🎓 Examens', folder: 'Examens', match: /^exam/ },
  resume: { label: '📌 Résumés', folder: 'Résumé', match: /^resume/ },
};

const HELP = `👋 Envoie-moi un fichier (cours, série, examen, solution…) et il sera ajouté au site.

1. Envoie le fichier, 20 Mo maximum.
2. Écris son nom dans la légende, par exemple : Série 3 [Semaphores]
   (sans légende, je garde le nom du fichier)
3. Choisis le module, le type et l'année.

Pour une solution, commence le nom par « Solution », par exemple : Solution Série 3.

${SITE}`;

const ADMIN_HELP = `

⚙️ Administrateur :
/gerer : supprimer, renommer ou déplacer un fichier
/gerer série 3 : chercher un fichier par son nom`;

// ---------- helpers (norm, slug and hash must stay the same as in scripts/build-content.js) ----------
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim();
const slug = s => norm(s).replace(/['"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'x';
const hash = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8);
const moduleName = folder => folder.replace(/\s*\([^)]*\)\s*$/, '');
const isAdmin = id => ADMINS.includes(String(id));

async function tg(method, body) {
  const res = await fetch(`https://api.telegram.org/bot${BOT}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (!json.ok) throw new Error(`Telegram ${method}: ${json.description}`);
  return json.result;
}

const gh = (path, init = {}) =>
  fetch(`https://api.github.com/repos/${REPO}/${path}`, {
    ...init,
    headers: { authorization: `Bearer ${GH}`, accept: 'application/vnd.github+json', 'user-agent': 'l3-si-bot' },
  });

/** GitHub call that must succeed. The status is kept on the error so that callers can retry. */
async function ghJson(path, method = 'GET', body) {
  const res = await gh(path, { method, body: body && JSON.stringify(body) });
  if (res.ok) return res.json();
  const detail = (await res.text()).slice(0, 200);
  throw Object.assign(new Error(`GitHub ${method} ${path.split('?')[0]}: ${res.status} ${detail}`), { status: res.status });
}

/**
 * What drive/ holds now, with paths relative to drive/.
 * A file's "key" is the same hash as in its address on the site.
 */
async function driveTree(ref = BRANCH) {
  const { tree } = await ghJson(`git/trees/${ref}?recursive=1`);
  const inDrive = tree.filter(e => e.path.startsWith('drive/')).map(e => ({ ...e, path: e.path.slice(6) }));
  return {
    folders: inDrive.filter(e => e.type === 'tree').map(e => e.path),
    // Loose files at the top of drive/ are not published, so they are left out.
    files: inDrive.filter(e => e.type === 'blob' && e.path.includes('/')).map(e => ({ path: e.path, sha: e.sha, mode: e.mode, key: hash(e.path) })),
    summaries: tree.filter(e => e.type === 'blob' && /^summaries\/.*\.md$/.test(e.path)),
  };
}
const driveFolders = async () => (await driveTree()).folders;

const modulesOf = folders => folders.filter(f => !f.includes('/')).sort((a, b) => a.localeCompare(b, 'fr'));
const currentYearOf = folders => folders.map(f => f.split('/').pop()).filter(f => /^\d{4}-\d{4}$/.test(f)).sort().pop();

/** File name that is safe on GitHub and Windows. "2023/2024" becomes "2023-2024". */
const cleanName = s =>
  s.replace(/[\/\\]/g, '-').replace(/[\u0000-\u001f<>:"|?*]/g, ' ').replace(/\s+/g, ' ').replace(/^[.~$\s]+/, '').trim();

/** The file carried by a message: { id, size, name, ext }. name is empty for a photo with no caption. */
function fileOf(msg) {
  const doc = msg?.document;
  const photo = msg?.photo?.at(-1);
  if (!doc && !photo) return null;
  const original = doc?.file_name ?? '';
  const ext = photo ? 'jpg' : (original.match(/\.([a-z0-9]+)$/i)?.[1] ?? '').toLowerCase();
  const withoutExt = s => (ext && s.toLowerCase().endsWith(`.${ext}`) ? s.slice(0, -ext.length - 1) : s);
  const caption = (msg.caption ?? '').split('\n')[0];
  const base = cleanName(withoutExt(cleanName(caption))) || cleanName(withoutExt(original));
  return { id: (doc ?? photo).file_id, size: (doc ?? photo).file_size ?? 0, name: base.slice(0, 120).trim(), ext };
}

/** Path inside drive/, reusing the folder names that the module already has. */
function targetPath(folders, mod, cat, thisYear, file) {
  const inModule = folders.filter(f => f.startsWith(`${mod}/`) && f.split('/').length === 2).map(f => f.split('/')[1]);
  const folder = inModule.find(f => CATEGORIES[cat].match.test(norm(f))) ?? CATEGORIES[cat].folder;
  let name = file.name;
  // In a shared "TD & TP" folder the site tells TD from TP by the file name.
  if (/^td\s*&\s*tp/.test(norm(folder))) {
    const looksTp = /^(solutions?\s*)?tp/.test(norm(name));
    if (cat === 'tp' && !looksTp) name = `TP - ${name}`;
    if (cat === 'td' && looksTp) name = `TD - ${name}`;
  }
  const year = thisYear ? currentYearOf(folders) : null;
  return [mod, folder, year, `${name}.${file.ext}`].filter(Boolean).join('/');
}

/** Copies the file from Telegram to GitHub. Returns 'ok' or 'exists'. */
async function publish(file, path) {
  const { file_path } = await tg('getFile', { file_id: file.id });
  const res = await fetch(`https://api.telegram.org/file/bot${BOT}/${file_path}`);
  if (!res.ok) throw new Error(`Telegram download: ${res.status}`);
  const content = Buffer.from(await res.arrayBuffer()).toString('base64');
  const url = `contents/${`drive/${path}`.split('/').map(encodeURIComponent).join('/')}`;
  for (let attempt = 0; ; attempt++) {
    // Without "sha", GitHub refuses to overwrite a file that already exists (422).
    const put = await gh(url, {
      method: 'PUT',
      body: JSON.stringify({ message: `Telegram: ${path.split('/').pop()}`, content, branch: BRANCH }),
    });
    if (put.ok) return 'ok';
    const detail = await put.text();
    if (put.status === 422 && detail.includes('sha')) return 'exists';
    // 409: another file was committed at the same moment.
    if (put.status !== 409 || attempt >= 4) throw new Error(`GitHub commit: ${put.status} ${detail.slice(0, 200)}`);
    await new Promise(r => setTimeout(r, 500 * (attempt + 1)));
  }
}

const siteLink = path => `${SITE}/view/${slug(moduleName(path.split('/')[0]))}-${hash(path)}`;

function resultText(status, path) {
  const link = siteLink(path);
  return status === 'ok'
    ? `✅ Ajouté : ${path}\n\nVisible sur le site dans quelques minutes :\n${link}`
    : `ℹ️ Un fichier porte déjà ce nom : ${path}\n${link}\n\nPour en ajouter un autre, renvoie-le avec un nom différent dans la légende.`;
}

// ---------- changing files that are already on the site ----------
/** Makes one commit from the entries returned by build(tree). Starts again if somebody else commits meanwhile. */
async function commitChange(message, build) {
  for (let attempt = 0; ; attempt++) {
    const head = (await ghJson(`git/ref/heads/${BRANCH}`)).object.sha;
    const base = (await ghJson(`git/commits/${head}`)).tree.sha;
    const entries = await build(await driveTree(base));
    const tree = await ghJson('git/trees', 'POST', { base_tree: base, tree: entries });
    const commit = await ghJson('git/commits', 'POST', { message, tree: tree.sha, parents: [head] });
    try {
      await ghJson(`git/refs/heads/${BRANCH}`, 'PATCH', { sha: commit.sha, force: false });
      return;
    } catch (e) {
      if (![409, 422].includes(e.status) || attempt >= 4) throw e;
      await new Promise(r => setTimeout(r, 500 * (attempt + 1)));
    }
  }
}

const removal = file => ({ path: `drive/${file.path}`, mode: file.mode, type: 'blob', sha: null });
const GONE = "Ce fichier n'est plus sur le site.";

function deleteFile(key, name) {
  return commitChange(`Telegram: suppression de ${name}`, ({ files }) => {
    const file = files.find(f => f.key === key);
    if (!file) throw new Error(GONE);
    return [removal(file)];
  });
}

/** Renames or moves a file. Chapter summaries that point to it are updated in the same commit. */
function moveFile(key, newPath) {
  return commitChange(`Telegram: ${newPath.split('/').pop()}`, async ({ files, summaries }) => {
    const file = files.find(f => f.key === key);
    if (!file) throw new Error(GONE);
    if (files.some(f => f.path === newPath)) throw new Error('Un fichier porte déjà ce nom à cet endroit.');
    const entries = [removal(file), { path: `drive/${newPath}`, mode: file.mode, type: 'blob', sha: file.sha }];
    const [mod, ...from] = file.path.split('/');
    const [newMod, ...to] = newPath.split('/');
    if (mod === newMod) {
      for (const s of summaries.filter(s => s.path.startsWith(`summaries/${slug(moduleName(mod))}/`))) {
        const text = Buffer.from((await ghJson(`git/blobs/${s.sha}`)).content, 'base64').toString('utf8');
        const updated = text.replace(/^chapter:.*$/m, line => line.replace(from.join('/'), () => to.join('/')));
        if (updated !== text) entries.push({ path: s.path, mode: s.mode, type: 'blob', content: updated });
      }
    }
    return entries;
  });
}

// ---------- keyboards ----------
const rows = (buttons, n) => buttons.reduce((r, b, i) => (i % n ? r.at(-1).push(b) : r.push([b]), r), []);
const moduleKeyboard = folders => ({
  inline_keyboard: rows(modulesOf(folders).map(m => ({ text: moduleName(m), callback_data: `m:${hash(m)}` })), 1),
});
const categoryKeyboard = m => ({
  inline_keyboard: [
    ...rows(Object.entries(CATEGORIES).map(([k, c]) => ({ text: c.label, callback_data: `c:${m}:${k}` })), 2),
    [{ text: '⬅️ Retour', callback_data: 'back' }],
  ],
});
const yearKeyboard = (m, c, year) => ({
  inline_keyboard: [
    [{ text: `🆕 Cette année (${year.replace('-', '/')})`, callback_data: `y:${m}:${c}:1` }],
    [{ text: '🗂 Années précédentes', callback_data: `y:${m}:${c}:0` }],
    [{ text: '⬅️ Retour', callback_data: `m:${m}` }],
  ],
});

const manageButton = path => ({ inline_keyboard: [[{ text: '⚙️ Gérer ce fichier', callback_data: `gv:${hash(path)}` }]] });

// ---------- /gerer (admins only) ----------
const PAGE = 8;
const short = (s, n = 60) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
const folderOf = path => path.split('/').slice(0, 2).join('/'); // "Module (X)/TD"
const inFolder = f => (f.path.split('/').length > 2 ? folderOf(f.path) : f.path.split('/')[0]);
const byName = (a, b) => a.path.localeCompare(b.path, 'fr', { numeric: true });
/** "2026-2027 · Série 3.pdf": the sub-folders stay visible, because names repeat between years. */
const fileLabel = f => f.path.split('/').slice(inFolder(f).split('/').length).join(' · ');
const fileButton = f => [{ text: short(fileLabel(f)), callback_data: `gv:${f.key}` }];

const manageModules = tree => ({
  text: '⚙️ Gérer les fichiers\n\nQuel module ?\n(ou cherche par nom : /gerer série 3)',
  reply_markup: { inline_keyboard: modulesOf(tree.folders).map(m => [{ text: moduleName(m), callback_data: `gm:${hash(m)}` }]) },
});

function searchResults(tree, query) {
  const words = norm(query).split(' ');
  const found = tree.files.filter(f => words.every(w => norm(f.path).includes(w))).sort(byName);
  if (!found.length) return { text: `🔎 Aucun fichier pour « ${short(query)} ».` };
  const more = found.length > 20 ? `\nLes 20 premiers sur ${found.length} : précise ta recherche.` : '';
  return {
    text: `🔎 ${short(query)}${more}`,
    reply_markup: { inline_keyboard: found.slice(0, 20).map(f => [{ text: short(`${f.path.split('/').pop()} (${moduleName(f.path.split('/')[0])})`), callback_data: `gv:${f.key}` }]) },
  };
}

async function onManage(q) {
  if (!isAdmin(q.from.id)) return;
  const box = q.message;
  // A message that carries a file has a caption, not a text, so the answer goes in a new message.
  const show = ({ text, reply_markup }) => (box.text
    ? tg('editMessageText', { chat_id: box.chat.id, message_id: box.message_id, text, reply_markup })
    : tg('sendMessage', { chat_id: box.chat.id, text, reply_markup }));
  const [action, key, m, cat, y] = q.data.split(':');
  const tree = await driveTree();

  if (action === 'gh') return show(manageModules(tree));
  if (action === 'gm') {
    const mod = modulesOf(tree.folders).find(f => hash(f) === key);
    if (!mod) return show(manageModules(tree));
    const counts = new Map();
    for (const f of tree.files.filter(f => f.path.startsWith(`${mod}/`)).sort(byName)) counts.set(inFolder(f), (counts.get(inFolder(f)) ?? 0) + 1);
    return show({
      text: `📚 ${moduleName(mod)}\n\nQuel dossier ?`,
      reply_markup: { inline_keyboard: [
        ...[...counts].map(([f, n]) => [{ text: `📁 ${f.split('/')[1] ?? 'Sans dossier'} (${n})`, callback_data: `gl:${hash(f)}:0` }]),
        [{ text: '⬅️ Retour', callback_data: 'gh' }],
      ] },
    });
  }
  if (action === 'gl') {
    const files = tree.files.filter(f => hash(inFolder(f)) === key).sort(byName);
    if (!files.length) return show(manageModules(tree));
    const pages = Math.ceil(files.length / PAGE);
    const page = Math.min(Number(m) || 0, pages - 1);
    const [mod, folder] = inFolder(files[0]).split('/');
    const nav = [];
    if (page > 0) nav.push({ text: '◀️', callback_data: `gl:${key}:${page - 1}` });
    if (page < pages - 1) nav.push({ text: '▶️', callback_data: `gl:${key}:${page + 1}` });
    return show({
      text: `📚 ${moduleName(mod)}${folder ? `\n📁 ${folder}` : ''}${pages > 1 ? `\nPage ${page + 1}/${pages}` : ''}\n\nQuel fichier ?`,
      reply_markup: { inline_keyboard: [
        ...files.slice(page * PAGE, (page + 1) * PAGE).map(fileButton),
        ...(nav.length ? [nav] : []),
        [{ text: '⬅️ Retour', callback_data: `gm:${hash(mod)}` }],
      ] },
    });
  }

  // --- everything below is about one file ---
  const file = tree.files.find(f => f.key === key);
  if (!file) return show({ text: `ℹ️ ${GONE}`, reply_markup: { inline_keyboard: [[{ text: '⚙️ Autres fichiers', callback_data: 'gh' }]] } });
  const parts = file.path.split('/');
  const name = parts.at(-1);
  const head = `📄 ${name}\n📁 ${parts.slice(0, -1).join(' / ')}`;
  const cancel = [{ text: '⬅️ Annuler', callback_data: `gv:${key}` }];

  if (action === 'gv') {
    return show({
      text: `${head}\n\n${siteLink(file.path)}`,
      reply_markup: { inline_keyboard: [
        [{ text: '✏️ Renommer', callback_data: `gr:${key}` }, { text: '📁 Déplacer', callback_data: `gt:${key}` }],
        [{ text: '🗑 Supprimer', callback_data: `gd:${key}` }],
        [{ text: '⬅️ Retour', callback_data: `gl:${hash(inFolder(file))}:0` }],
      ] },
    });
  }
  if (action === 'gd') {
    return show({ text: `${head}\n\n🗑 Supprimer ce fichier du site ?`, reply_markup: { inline_keyboard: [[{ text: '🗑 Oui, supprimer', callback_data: `gx:${key}` }], cancel] } });
  }
  if (action === 'gr') {
    return tg('sendMessage', {
      chat_id: box.chat.id,
      text: `✏️ Réponds à ce message avec le nouveau nom de :\n${name}\n\nRéf : ${key}`,
      reply_markup: { force_reply: true, input_field_placeholder: 'Série 3 [Semaphores]' },
    });
  }
  if (action === 'gt') {
    return show({ text: `${head}\n\n📁 Déplacer vers quel module ?`, reply_markup: { inline_keyboard: [...modulesOf(tree.folders).map(f => [{ text: moduleName(f), callback_data: `gc:${key}:${hash(f)}` }]), cancel] } });
  }
  if (action === 'gc') {
    return show({ text: `${head}\n\nQuel type de document ?`, reply_markup: { inline_keyboard: [...rows(Object.entries(CATEGORIES).map(([k, c]) => ({ text: c.label, callback_data: `gy:${key}:${m}:${k}` })), 2), cancel] } });
  }

  const year = currentYearOf(tree.folders);
  if (action === 'gy' && year) {
    return show({ text: `${head}\n\nQuelle année ?`, reply_markup: { inline_keyboard: [
      [{ text: `🆕 Cette année (${year.replace('-', '/')})`, callback_data: `gz:${key}:${m}:${cat}:1` }],
      [{ text: '🗂 Années précédentes', callback_data: `gz:${key}:${m}:${cat}:0` }],
      cancel,
    ] } });
  }

  const other = { inline_keyboard: [[{ text: '⚙️ Autres fichiers', callback_data: 'gh' }]] };
  try {
    if (action === 'gx') {
      await show({ text: `${head}\n\n⏳ Suppression…` });
      await deleteFile(key, name);
      return await show({ text: `🗑 Supprimé : ${file.path}\n\nIl disparaîtra du site dans quelques minutes.`, reply_markup: other });
    }
    const mod = modulesOf(tree.folders).find(f => hash(f) === m);
    if (!mod || !Object.hasOwn(CATEGORIES, cat ?? '')) return;
    const path = targetPath(tree.folders, mod, cat, y === '1', splitName(name));
    if (path === file.path) return show({ text: `${head}\n\nℹ️ Le fichier est déjà à cet endroit.`, reply_markup: manageButton(path) });
    await show({ text: `${head}\n\n⏳ Déplacement…` });
    await moveFile(key, path);
    return await show({ text: movedText(path), reply_markup: manageButton(path) });
  } catch (e) {
    await show({ text: `${head}\n\n⚠️ Échec : ${e.message}`.slice(0, 1000), reply_markup: manageButton(file.path) });
    throw e;
  }
}

const splitName = fileName => {
  const dot = fileName.lastIndexOf('.');
  return { name: fileName.slice(0, dot), ext: fileName.slice(dot + 1) };
};
const movedText = path => `✅ Modifié : ${path}\n\nNouvelle adresse, dans quelques minutes :\n${siteLink(path)}`;

/** The admin answered the "nouveau nom" message, which carries the key of the file. */
async function onRename(msg, key, say) {
  const file = (await driveTree()).files.find(f => f.key === key);
  if (!file) return say(`ℹ️ ${GONE}`);
  const { ext } = splitName(file.path.split('/').pop());
  let name = cleanName(msg.text.split('\n')[0]);
  if (name.toLowerCase().endsWith(`.${ext.toLowerCase()}`)) name = name.slice(0, -ext.length - 1).trim();
  name = name.slice(0, 120).trim();
  if (!name) return say("❌ Ce nom n'est pas valide.");
  const path = [...file.path.split('/').slice(0, -1), `${name}.${ext}`].join('/');
  if (path === file.path) return say('ℹ️ Le fichier porte déjà ce nom.');
  try {
    await moveFile(key, path);
  } catch (e) {
    await say(`⚠️ Échec : ${e.message}`.slice(0, 1000), manageButton(file.path));
    throw e;
  }
  return say(movedText(path), manageButton(path));
}

// ---------- updates ----------
async function onMessage(msg) {
  if (msg.chat.type !== 'private') return;
  const say = (text, reply_markup) => tg('sendMessage', { chat_id: msg.chat.id, text, reply_markup, reply_parameters: { message_id: msg.message_id, allow_sending_without_reply: true } });

  if (msg.text?.startsWith('/id')) return say(`Ton identifiant Telegram : ${msg.from.id}`);
  if (isAdmin(msg.from.id) && msg.text) {
    const command = msg.text.match(/^\/gerer(?:@\w+)?(?:\s+(.+))?$/is);
    if (command) {
      const tree = await driveTree();
      const { text, reply_markup } = command[1] ? searchResults(tree, command[1]) : manageModules(tree);
      return say(text, reply_markup);
    }
    const asked = msg.reply_to_message;
    const key = String(asked?.from?.id) === BOT.split(':')[0] && asked.text?.match(/^✏️[^]*\nRéf : ([0-9a-f]{8})$/)?.[1];
    if (key && !msg.text.startsWith('/')) return onRename(msg, key, say);
  }
  const file = fileOf(msg);
  if (!file) return say(isAdmin(msg.from.id) ? HELP + ADMIN_HELP : HELP);
  if (!ALLOWED.has(file.ext)) return say('❌ Ce type de fichier n\'est pas accepté. Envoie un PDF, une image, un document Office, du code ou un ZIP.');
  if (file.size > MAX_SIZE) return say('❌ Fichier trop gros : 20 Mo maximum.');
  if (!file.name) return say('✏️ Renvoie la photo avec son nom dans la légende, par exemple : Test 1 (G6)');

  await tg('sendMessage', {
    chat_id: msg.chat.id,
    text: `📄 ${file.name}.${file.ext}\n\nQuel module ?`,
    reply_parameters: { message_id: msg.message_id },
    reply_markup: moduleKeyboard(await driveFolders()),
  });
}

async function onButton(q) {
  const box = q.message;
  if (!box) return;
  if (/^g[a-z](:|$)/.test(q.data ?? '')) return onManage(q);
  const [action, m, cat, y, chat] = (q.data ?? '').split(':');
  const target = { chat_id: box.chat.id, message_id: box.message_id };

  // --- admin: approve or refuse. The message is the file itself, with its name on the caption's first line. ---
  if (action === 'ok' || action === 'no') {
    if (!isAdmin(q.from.id)) return;
    const title = (box.caption ?? '').split('\n')[0];
    const mark = (text, reply_markup) => tg('editMessageCaption', { ...target, caption: `${title}\n\n${text}`.slice(0, 1024), reply_markup });
    const notify = text => tg('sendMessage', { chat_id: chat, text }).catch(() => {});
    if (action === 'no') {
      await mark('❌ Refusé');
      return notify(`❌ Ton fichier « ${title} » n'a pas été retenu.`);
    }
    const buttons = box.reply_markup;
    await mark('⏳ Publication…');
    try {
      const folders = await driveFolders();
      const mod = modulesOf(folders).find(f => hash(f) === m);
      if (!mod) throw new Error('module introuvable');
      const file = fileOf(box);
      const path = targetPath(folders, mod, cat, y === '1', file);
      const text = resultText(await publish(file, path), path);
      await mark(text, manageButton(path));
      return notify(text);
    } catch (e) {
      // Put the buttons back so that the admin can try again.
      await tg('editMessageCaption', { ...target, caption: `${title}\n\n⚠️ Échec, réessaie. ${e.message}`.slice(0, 1024), reply_markup: buttons });
      throw e;
    }
  }

  // --- sender: module > category > year. The file is in the message that the bot replied to. ---
  const edit = (text, reply_markup) => tg('editMessageText', { ...target, text, reply_markup });
  const file = fileOf(box.reply_to_message);
  if (!file) return edit('❌ Je ne retrouve plus le fichier. Renvoie-le.');
  const title = `${file.name}.${file.ext}`;
  const folders = await driveFolders();
  if (action === 'back') return edit(`📄 ${title}\n\nQuel module ?`, moduleKeyboard(folders));

  const mod = modulesOf(folders).find(f => hash(f) === m);
  if (!mod) return edit(`📄 ${title}\n\nQuel module ?`, moduleKeyboard(folders));
  const head = `📄 ${title}\n📚 ${moduleName(mod)}`;
  if (action === 'm') return edit(`${head}\n\nQuel type de document ?`, categoryKeyboard(m));
  if (!Object.hasOwn(CATEGORIES, cat ?? '')) return;
  const year = currentYearOf(folders);
  if (action === 'c' && year) return edit(`${head}\n${CATEGORIES[cat].label}\n\nQuelle année ?`, yearKeyboard(m, cat, year));

  const thisYear = action === 'y' && y === '1';
  const path = targetPath(folders, mod, cat, thisYear, file);
  if (isAdmin(q.from.id) || AUTO_PUBLISH) {
    await edit(`📄 ${title}\n\n⏳ Publication…`);
    try {
      return await edit(resultText(await publish(file, path), path), isAdmin(q.from.id) ? manageButton(path) : undefined);
    } catch (e) {
      await edit(`📄 ${title}\n\n⚠️ Échec de la publication. Renvoie le fichier plus tard.`);
      throw e;
    }
  }

  if (!ADMINS.length) return edit("⚠️ Le bot n'a pas encore d'administrateur. Réessaie plus tard.");
  await edit(`📄 ${title}\n\n⏳ Envoi à l'administrateur…`);
  const from = [q.from.first_name, q.from.username && `@${q.from.username}`].filter(Boolean).join(' ');
  const isPhoto = !!box.reply_to_message.photo;
  const sent = await Promise.allSettled(ADMINS.map(admin => tg(isPhoto ? 'sendPhoto' : 'sendDocument', {
    chat_id: admin,
    [isPhoto ? 'photo' : 'document']: file.id,
    caption: `${title}\n\n📁 ${path}\n👤 ${from}`,
    reply_markup: {
      inline_keyboard: [[
        { text: '✅ Publier', callback_data: `ok:${m}:${cat}:${thisYear ? 1 : 0}:${box.chat.id}` },
        { text: '❌ Refuser', callback_data: `no::::${box.chat.id}` },
      ]],
    },
  })));
  if (!sent.some(s => s.status === 'fulfilled')) {
    await edit(`📄 ${title}\n\n⚠️ L'administrateur est injoignable. Réessaie plus tard.`);
    throw sent[0].reason;
  }
  return edit(`📄 ${title}\n\n🙏 Merci ! Le fichier sera ajouté au site dès qu'un administrateur l'aura validé.`);
}

// ---------- routes ----------
export async function POST(request) {
  if (!BOT || request.headers.get('x-telegram-bot-api-secret-token') !== SECRET) return new Response('forbidden', { status: 403 });
  try {
    const update = await request.json();
    if (update.message) await onMessage(update.message);
    if (update.callback_query) {
      await tg('answerCallbackQuery', { callback_query_id: update.callback_query.id }).catch(() => {});
      await onButton(update.callback_query);
    }
  } catch (e) {
    console.error(e.message);
  }
  // Always 200, otherwise Telegram sends the same update again and again.
  return new Response('ok');
}

/** /api/telegram: shows what is configured. /api/telegram?setup=1: connects the bot to this address. */
export async function GET(request) {
  const state = { botToken: !!BOT, githubToken: !!GH, admins: ADMINS.length };
  if (BOT && new URL(request.url, SITE).searchParams.get('setup') === '1') {
    try {
      await tg('setWebhook', { url: `${SITE}/api/telegram`, secret_token: SECRET, allowed_updates: ['message', 'callback_query'] });
      state.webhook = 'connected';
      const basic = [{ command: 'start', description: 'Aide' }, { command: 'id', description: 'Mon identifiant Telegram' }];
      await tg('setMyCommands', { commands: basic });
      for (const admin of ADMINS) {
        await tg('setMyCommands', { commands: [{ command: 'gerer', description: 'Supprimer, renommer ou déplacer un fichier' }, ...basic], scope: { type: 'chat', chat_id: admin } });
      }
      state.menu = 'ok';
    } catch (e) {
      state.webhook = e.message;
    }
  }
  return Response.json(state);
}
