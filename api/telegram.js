/**
 * Telegram bot -> website.
 *
 * A student sends a file to the bot in a private chat and picks module / category / year.
 * An admin approves it, the file is committed to drive/ on GitHub, and Vercel redeploys the site.
 *
 * Environment variables (Vercel > Settings > Environment Variables):
 *   TELEGRAM_BOT_TOKEN     token given by @BotFather
 *   GITHUB_TOKEN           fine-grained token, this repository only, "Contents: Read and write"
 *   TELEGRAM_ADMIN_IDS     Telegram ids that approve files, separated by commas (send /id to the bot)
 *   TELEGRAM_AUTO_PUBLISH  optional: "1" publishes everybody's files without approval
 *
 * After deploying, open /api/telegram?setup=1 once to connect the bot to the site.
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

/** Folders that exist in drive/ now, relative to drive/. */
async function driveFolders() {
  const res = await gh(`git/trees/${BRANCH}?recursive=1`);
  if (!res.ok) throw new Error(`GitHub tree: ${res.status}`);
  const { tree } = await res.json();
  return tree.filter(e => e.type === 'tree' && e.path.startsWith('drive/')).map(e => e.path.slice(6));
}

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

function resultText(status, path) {
  const mod = path.split('/')[0];
  const link = `${SITE}/view/${slug(moduleName(mod))}-${hash(path)}`;
  return status === 'ok'
    ? `✅ Ajouté : ${path}\n\nVisible sur le site dans quelques minutes :\n${link}`
    : `ℹ️ Un fichier porte déjà ce nom : ${path}\n${link}\n\nPour en ajouter un autre, renvoie-le avec un nom différent dans la légende.`;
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

// ---------- updates ----------
async function onMessage(msg) {
  if (msg.chat.type !== 'private') return;
  const say = text => tg('sendMessage', { chat_id: msg.chat.id, text, reply_parameters: { message_id: msg.message_id, allow_sending_without_reply: true } });

  if (msg.text?.startsWith('/id')) return say(`Ton identifiant Telegram : ${msg.from.id}`);
  const file = fileOf(msg);
  if (!file) return say(HELP);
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
  const [action, m, cat, y, chat] = (q.data ?? '').split(':');
  const target = { chat_id: box.chat.id, message_id: box.message_id };

  // --- admin: approve or refuse. The message is the file itself, with its name on the caption's first line. ---
  if (action === 'ok' || action === 'no') {
    if (!isAdmin(q.from.id)) return;
    const title = (box.caption ?? '').split('\n')[0];
    const mark = text => tg('editMessageCaption', { ...target, caption: `${title}\n\n${text}`.slice(0, 1024) });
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
      await mark(text);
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
      return await edit(resultText(await publish(file, path), path));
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
    } catch (e) {
      state.webhook = e.message;
    }
  }
  return Response.json(state);
}
