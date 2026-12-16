import {
  BookOpen,
  Braces,
  Briefcase,
  Calendar,
  Cpu,
  Dices,
  File,
  FileArchive,
  FileCode,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileVideo,
  MousePointerClick,
  Presentation,
  Sigma,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import type { FileType } from '../data/types';

/** Module icons by name (the name comes from scripts/modules.config.json). */
const moduleIcons: Record<string, LucideIcon> = {
  braces: Braces,
  workflow: Workflow,
  'mouse-pointer': MousePointerClick,
  dices: Dices,
  sigma: Sigma,
  cpu: Cpu,
  briefcase: Briefcase,
  calendar: Calendar,
  'book-open': BookOpen,
};

export const moduleIcon = (name: string): LucideIcon => moduleIcons[name] ?? BookOpen;

export const fileTypeIcons: Record<FileType, LucideIcon> = {
  pdf: FileText,
  image: FileImage,
  code: FileCode,
  doc: FileText,
  sheet: FileSpreadsheet,
  slides: Presentation,
  video: FileVideo,
  archive: FileArchive,
  other: File,
};

/** Small color hint per file type (icon tile). */
export const fileTypeTone: Record<FileType, string> = {
  pdf: 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-300',
  image: 'bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-300',
  code: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300',
  doc: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300',
  sheet: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300',
  slides: 'bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-300',
  video: 'bg-pink-50 text-pink-600 dark:bg-pink-500/10 dark:text-pink-300',
  archive: 'bg-stone-100 text-stone-600 dark:bg-stone-500/10 dark:text-stone-300',
  other: 'bg-neutral-100 text-neutral-600 dark:bg-neutral-500/10 dark:text-neutral-300',
};
