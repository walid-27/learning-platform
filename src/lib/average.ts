/**
 * Semester 5 grading scheme (L3 SI): teaching units, coefficients and credits.
 * A module mark is: Exam × examWeight + (average of TD/TP) × (1 − examWeight).
 * A module with an exam only is its exam mark.
 */
export type Mark = 'td' | 'tp' | 'exam';

export interface GradedModule {
  key: string;
  name: string;
  /** Site module id, for the link to its files */
  moduleId: string;
  coef: number;
  credits: number;
  marks: Mark[];
}

export interface TeachingUnit {
  key: string;
  name: string;
  modules: GradedModule[];
}

export const SEMESTER: TeachingUnit[] = [
  {
    key: 'uf1',
    name: 'Unité Fondamentale 1',
    modules: [
      { key: 'se', name: "Systèmes d'exploitation", moduleId: 'systeme-dexploitation', coef: 3, credits: 5, marks: ['td', 'tp', 'exam'] },
      { key: 'compil', name: 'Compilation', moduleId: 'compilation', coef: 3, credits: 5, marks: ['td', 'tp', 'exam'] },
    ],
  },
  {
    key: 'uf2',
    name: 'Unité Fondamentale 2',
    modules: [
      { key: 'gl', name: 'Génie Logiciel', moduleId: 'genie-logiciel', coef: 3, credits: 5, marks: ['td', 'tp', 'exam'] },
      { key: 'ihm', name: 'IHM', moduleId: 'interface-homme-machine', coef: 3, credits: 5, marks: ['td', 'tp', 'exam'] },
    ],
  },
  {
    key: 'um',
    name: 'Unité Méthodologique',
    modules: [
      { key: 'pl', name: 'Programmation Linéaire', moduleId: 'programmation-lineaire', coef: 2, credits: 4, marks: ['td', 'exam'] },
      { key: 'proba', name: 'Probabilités', moduleId: 'probabilites-statistiques', coef: 2, credits: 4, marks: ['td', 'exam'] },
    ],
  },
  {
    key: 'ut',
    name: 'Unité Transversale',
    modules: [
      { key: 'eco', name: 'Économie Numérique et Veille Stratégique', moduleId: 'economie-veille-strategique', coef: 1, credits: 2, marks: ['exam'] },
    ],
  },
];

export const PASS_MARK = 10;
export const DEFAULT_EXAM_WEIGHT = 0.6;

/** Marks typed by the student, e.g. { "se.td": 12.5 }. Missing marks count as 0. */
export type Marks = Record<string, number | undefined>;

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

export function moduleAverage(m: GradedModule, marks: Marks, examWeight = DEFAULT_EXAM_WEIGHT) {
  const v = (k: Mark) => marks[`${m.key}.${k}`] ?? 0;
  const cc = m.marks.filter(k => k !== 'exam');
  if (!cc.length) return v('exam');
  return v('exam') * examWeight + (sum(cc.map(v)) / cc.length) * (1 - examWeight);
}

export interface UnitResult {
  unit: TeachingUnit;
  coef: number;
  credits: number;
  average: number;
  earned: number;
  modules: { module: GradedModule; average: number; earned: number }[];
}

export function computeSemester(marks: Marks, examWeight = DEFAULT_EXAM_WEIGHT) {
  const units: UnitResult[] = SEMESTER.map(unit => {
    const modules = unit.modules.map(module => ({ module, average: moduleAverage(module, marks, examWeight), earned: 0 }));
    const coef = sum(unit.modules.map(m => m.coef));
    const credits = sum(unit.modules.map(m => m.credits));
    const average = sum(modules.map(x => x.average * x.module.coef)) / coef;
    return { unit, coef, credits, average, earned: 0, modules };
  });
  const coef = sum(units.map(u => u.coef));
  const credits = sum(units.map(u => u.credits));
  const average = sum(units.map(u => u.average * u.coef)) / coef;
  const validated = average >= PASS_MARK;

  // Credits: a module passed (≥ 10) earns its credits; a unit passed earns all of its
  // credits (compensation inside the unit); a semester passed earns all 30 credits.
  for (const u of units) {
    for (const x of u.modules) x.earned = validated || u.average >= PASS_MARK || x.average >= PASS_MARK ? x.module.credits : 0;
    u.earned = sum(u.modules.map(x => x.earned));
  }
  const earned = sum(units.map(u => u.earned));
  return { units, coef, credits, average, earned, validated };
}
