import raw from './content.json';
import type { Category, Content, CourseFile, Module, Summary } from './types';
import { CATEGORIES } from './types';

export * from './types';

export const content = raw as Content;

export const modules: Module[] = content.modules;

const allModules: Module[] = modules;
const moduleById = new Map(allModules.map(m => [m.id, m]));
const fileById = new Map(allModules.flatMap(m => m.files.map(f => [f.id, f] as const)));

export const allFiles: CourseFile[] = allModules.flatMap(m => m.files);

export const allSummaries: Summary[] = modules.flatMap(m => m.summaries);
const summaryById = new Map(allSummaries.map(s => [s.id, s]));
export const getSummary = (id: string | undefined) => (id ? summaryById.get(id) : undefined);

/** Text of every summary, loaded only when a summary is opened. */
let bodies: Promise<Record<string, string>> | undefined;
export const loadSummaryText = (id: string) => (bodies ??= import('./summaries.json').then(m => m.default as Record<string, string>)).then(b => b[id] ?? '');

export const getModule = (id: string | undefined) => (id ? moduleById.get(id) : undefined);
export const getFile = (id: string | undefined) => (id ? fileById.get(id) : undefined);

/** Download URL of a file: the site's own copy, or Google Drive. */
export const fileUrl = (f: CourseFile) =>
  f.hosted || !f.driveId
    ? `${import.meta.env.BASE_URL}${f.url}`
    : `https://drive.usercontent.google.com/download?id=${f.driveId}&export=download`;

/** Google Drive page of a file (opens in Drive, where it can also be saved to one's own Drive). */
export const driveViewUrl = (f: CourseFile) => (f.driveId ? `https://drive.google.com/file/d/${f.driveId}/view` : undefined);

/** Embeddable Google Drive preview (works for PDF, images, Word, Excel, code…). */
export const drivePreviewUrl = (f: CourseFile) => (f.driveId ? `https://drive.google.com/file/d/${f.driveId}/preview` : undefined);

/** The public Google Drive folder of the semester. */
export const DRIVE_FOLDER_URL = 'https://drive.google.com/drive/folders/16JZRZkhWAPvzM1_g8iPvSqJj_nyjvcq0';

export const filesByCategory = (m: Module) => {
  const map = Object.fromEntries(CATEGORIES.map(c => [c, [] as CourseFile[]])) as Record<Category, CourseFile[]>;
  for (const f of m.files) map[f.category].push(f);
  return map;
};

/** Files a student works through. */
export const studyFiles: CourseFile[] = modules.flatMap(m => m.files);

/** The current academic year, e.g. "2026/2027", if drive/ has a year folder. */
export const currentYear: string | undefined = content.currentYear;

/** This year's documents of a module (or of every module). */
export const currentFiles = (m?: Module) => (m ? m.files : studyFiles).filter(f => f.current);
