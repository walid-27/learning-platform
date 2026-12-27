/**
 * All interface text lives here: French (`fr`, below) and Arabic (`ar`, ./ar.ts).
 * To add a language, copy `fr`, translate the values (keep the keys) and add it to
 * `dictionaries` and `LOCALES`. The chosen language is kept in localStorage; changing
 * it reloads the page (index.html sets <html lang dir> before the first paint).
 */
import type { Category, FileType } from '../data/types';
import { ar } from './ar';

const fr = {
  appName: 'L3 SI',
  appTagline: 'Semestre 5',
  skipToContent: 'Aller au contenu',

  /** The language switch shows the other language, so its label is written in that language. */
  language: {
    switchLabel: 'عرض الموقع بالعربية',
    switchShort: 'ع',
  },

  nav: {
    home: 'Accueil',
    search: 'Recherche',
    mySpace: 'Mon espace',
    average: 'Calcul de moyenne',
    modules: 'Modules',
    collapse: 'Réduire le menu',
    expand: 'Agrandir le menu',
    main: 'Navigation principale',
  },

  theme: {
    toLight: 'Passer en mode clair',
    toDark: 'Passer en mode sombre',
  },

  home: {
    kicker: 'Systèmes d’Information',
    title: 'L3 SI, Semestre 5',
    subtitle: 'Tous tes cours, TD, TP, tests et examens corrigés, rangés par module et dans l’ordre où tu les étudies.',
    searchPlaceholder: 'Rechercher un cours, une série, un examen…',
    statModules: 'modules',
    statFiles: 'fichiers',
    statDone: 'terminés',
    continue: 'Reprendre là où tu t’es arrêté',
    recent: 'Consultés récemment',
    modulesTitle: 'Les modules',
    newTitle: (year: string) => `Nouveau cette année · ${year}`,
    newSubtitle: 'Les cours, séries et TP de cette année, ajoutés à côté des documents des années précédentes.',
    newCount: (n: number) => `${n} nouveau${n > 1 ? 'x' : ''}`,
    statNew: 'nouveaux cette année',
    shareText: 'Tu as des ressources (cours, séries, examens corrigés…) ? Envoie-les à notre bot Telegram : elles seront ajoutées au site après validation.',
    shareButton: 'Envoyer sur Telegram',
    channelButton: 'Rejoindre la chaîne',
    tipTitle: 'Conseil d’étude',
    tip: 'Lis le cours, fais la série de TD sans regarder, puis compare avec le corrigé. Termine par un examen des années précédentes.',
  },

  module: {
    files: (n: number) => `${n} fichier${n > 1 ? 's' : ''}`,
    teacher: 'Enseignant·e',
    progress: (done: number, total: number) => `${done} / ${total} terminés`,
    backToModules: 'Tous les modules',
    categories: 'Catégories',
    notFound: 'Ce module n’existe pas.',
    thisYear: (year: string) => `Cette année · ${year}`,
    previousYears: 'Années précédentes',
    previousYearsHint: 'Anciennes versions, souvent avec leur corrigé : utiles pour s’entraîner.',
  },

  categories: {
    cours: 'Cours',
    td: 'TD',
    tp: 'TP',
    tests: 'Tests',
    examens: 'Examens',
    ressources: 'Ressources',
    autres: 'Autres',
  } satisfies Record<Category, string>,

  categoryHints: {
    cours: 'Les chapitres du cours, dans l’ordre.',
    td: 'Séries d’exercices. Le corrigé est placé juste après chaque série.',
    tp: 'Travaux pratiques et leurs solutions.',
    tests: 'Tests et interrogations des différents groupes.',
    examens: 'Examens et rattrapages, du plus récent au plus ancien.',
    ressources: 'Résumés, exposés, projets et documents utiles.',
    autres: 'Fichiers qui ne rentrent dans aucune autre catégorie.',
  } satisfies Record<Category, string>,

  empty: {
    cours: 'Aucun cours n’a encore été ajouté pour ce module.',
    td: 'Aucune série de TD n’a encore été ajoutée.',
    tp: 'Aucun TP n’a encore été ajouté.',
    tests: 'Aucun test n’a encore été ajouté.',
    examens: 'Aucun examen n’a encore été ajouté.',
    ressources: 'Aucune ressource supplémentaire pour l’instant.',
    autres: 'Rien ici.',
  } satisfies Record<Category, string>,

  fileTypes: {
    pdf: 'PDF',
    image: 'Image',
    code: 'Code',
    doc: 'Word',
    sheet: 'Tableur',
    slides: 'Présentation',
    video: 'Vidéo',
    archive: 'Archive',
    other: 'Fichier',
  } satisfies Record<FileType, string>,

  file: {
    open: 'Ouvrir',
    download: 'Télécharger',
    solution: 'Corrigé',
    solutionIncluded: 'Avec corrigé',
    seeSolution: 'Voir le corrigé',
    seeSolutions: (n: number) => `Voir les corrigés (${n})`,
    seeSubject: 'Voir le sujet',
    favorite: 'Ajouter aux favoris',
    unfavorite: 'Retirer des favoris',
    done: 'Terminé',
    newThisYear: 'Document de cette année',
    markDone: 'Marquer comme terminé',
    markUndone: 'Marquer comme non terminé',
    openTitle: (title: string) => `Ouvrir « ${title} »`,
    downloadTitle: (title: string) => `Télécharger « ${title} »`,
  },

  viewer: {
    previous: 'Précédent',
    next: 'Suivant',
    previousPage: 'Page précédente',
    nextPage: 'Page suivante',
    page: 'Page',
    of: 'sur',
    zoomIn: 'Zoom avant',
    zoomOut: 'Zoom arrière',
    fitWidth: 'Ajuster à la largeur',
    fullscreen: 'Plein écran',
    exitFullscreen: 'Quitter le plein écran',
    openOriginal: 'Ouvrir en taille réelle',
    breadcrumb: 'Fil d’Ariane',
    loading: 'Chargement du document…',
    error: 'Impossible d’afficher ce PDF. Tu peux le télécharger.',
    noPreview: 'Aperçu non disponible pour ce type de fichier.',
    noPreviewHint: 'Télécharge-le pour l’ouvrir avec l’application adaptée.',
    codeError: 'Impossible de charger ce fichier.',
    notFound: 'Ce fichier n’existe pas ou a été déplacé.',
    position: (i: number, n: number) => `${i} / ${n} dans ce module`,
    nextUp: 'À suivre',
    keyboardHint: 'Astuce : utilise ← et → pour changer de page.',
    openInDrive: 'Ouvrir dans Drive',
    openInDriveHint: 'Ouvrir ce fichier dans Google Drive (nouvel onglet)',
    driveLoading: 'Chargement depuis Google Drive…',
    driveFallback: 'L’aperçu ne s’affiche pas ? Ouvre le fichier directement dans Google Drive.',
  },

  search: {
    title: 'Recherche',
    placeholder: 'Rechercher dans tous les modules…',
    label: 'Rechercher',
    clear: 'Effacer',
    filters: 'Filtres',
    allModules: 'Tous les modules',
    allCategories: 'Toutes les catégories',
    module: 'Module',
    category: 'Catégorie',
    results: (n: number) => `${n} résultat${n > 1 ? 's' : ''}`,
    noResults: 'Aucun résultat',
    noResultsHint: 'Essaie un autre mot, par exemple « série 3 », « examen 2024 » ou « UML ».',
    startTitle: 'Que cherches-tu ?',
    startHint: 'Tape le nom d’un chapitre, d’une série, d’un examen ou d’un module.',
    suggestions: 'Suggestions',
  },

  mySpace: {
    title: 'Mon espace',
    subtitle: 'Ta progression et tes favoris, enregistrés sur cet appareil.',
    progress: 'Progression par module',
    files: 'Mes fichiers',
    overall: 'Progression globale',
    favorites: 'Favoris',
    favoritesEmpty: 'Aucun favori pour l’instant. Clique sur le cœur d’un fichier pour le retrouver ici.',
    completed: 'Terminés',
    completedEmpty: 'Aucun fichier terminé. Utilise « Marquer comme terminé » dans le lecteur.',
    recent: 'Historique',
    recentEmpty: 'Tu n’as encore ouvert aucun fichier.',
    reset: 'Tout réinitialiser',
    resetConfirm: 'Effacer ta progression, tes favoris et ton historique sur cet appareil ?',
    localNote: 'Les données restent dans ce navigateur. Elles ne sont pas synchronisées entre appareils.',
  },

  summary: {
    tab: 'Résumés',
    short: 'Résumé',
    kicker: 'Résumé du chapitre',
    hint: 'L’essentiel de chaque chapitre pour réviser vite. Ouvre le cours complet pour les détails et les exemples.',
    read: 'Résumé',
    readLong: 'Lire le résumé de ce chapitre',
    fromChapter: 'Résumé de :',
    minutes: (n: number) => `${n} min de lecture`,
    notFound: 'Ce résumé n’existe pas.',
    disclaimer: 'Résumé écrit à partir du cours pour aider à réviser. Il ne remplace pas le cours : en cas de doute, c’est le cours de l’enseignant·e qui fait foi.',
  },

  average: {
    kicker: 'Semestre 5',
    title: 'Calcul de la moyenne du semestre',
    subtitle: 'Entre tes notes de TD, TP et examen : la moyenne de chaque module, de chaque unité et du semestre se calcule tout de suite, avec les crédits obtenus.',
    homeHint: 'Entre tes notes de TD, TP et examen : moyenne et crédits calculés tout de suite.',
    reset: 'Effacer les notes',
    semesterAverage: 'Moyenne du semestre',
    semester: 'Semestre S5',
    validated: 'Semestre validé : 30 crédits',
    notValidated: 'Semestre non validé',
    empty: 'Entre tes notes pour voir le résultat',
    credits: (earned: number, total: number) => `${earned} / ${total} crédits obtenus`,
    colModule: 'Module',
    colCoef: 'Coef',
    colCredits: 'Créd',
    colMarks: 'Notes TD | TP | Examen',
    colAverage: 'Moyenne',
    colEarned: 'Créd. obtenus',
    marks: { td: 'TD', tp: 'TP', exam: 'Examen' },
    markLabel: (kind: string, module: string) => `Note de ${kind}, ${module} (sur 20)`,
    howTitle: 'Comment c’est calculé',
    ruleModule3: (exam: number) => `Module avec TD et TP : examen × ${exam}% + moyenne (TD, TP) × ${100 - exam}%.`,
    ruleModule2: (exam: number) => `Module avec TD seulement : examen × ${exam}% + TD × ${100 - exam}%.`,
    ruleExamOnly: 'Module sans TD (Économie) : la note d’examen.',
    ruleUnit: 'Unité et semestre : moyenne des modules pondérée par les coefficients (total 17).',
    ruleCredits: 'Crédits : un module ≥ 10 donne ses crédits ; une unité ≥ 10 donne tous ses crédits (compensation) ; un semestre ≥ 10 donne les 30 crédits.',
    weightTitle: 'Poids de l’examen',
    weightHint: 'En général 60 % examen et 40 % contrôle continu. Change-le si ton enseignant·e utilise une autre règle.',
    localNote: 'Tes notes restent dans ce navigateur. Elles ne sont envoyées nulle part.',
    invalidMark: 'Entre 0 et 20',
    invalidWarning: (n: number) =>
      n > 1
        ? `${n} notes ne sont pas valides : elles ne sont pas comptées. Une note doit être entre 0 et 20.`
        : 'Une note n’est pas valide : elle n’est pas comptée. Une note doit être entre 0 et 20.',
  },

  notFound: {
    title: 'Page introuvable',
    text: 'La page que tu cherches n’existe pas ou a été déplacée.',
    back: 'Retour à l’accueil',
  },

  common: {
    loading: 'Chargement…',
    seeAll: 'Tout voir',
    close: 'Fermer',
  },
};

export type Dictionary = typeof fr;

const dictionaries = { fr, ar } satisfies Record<string, Dictionary>;
export type Locale = keyof typeof dictionaries;

/** Same key as the inline script in index.html. */
const LOCALE_KEY = 'l3si:locale';

function savedLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_KEY);
    if (saved && saved in dictionaries) return saved as Locale;
  } catch {
    /* private mode */
  }
  return 'fr';
}

export const locale: Locale = savedLocale();
export const dir: 'ltr' | 'rtl' = locale === 'ar' ? 'rtl' : 'ltr';
export const t: Dictionary = dictionaries[locale];

/** The other language, for the FR / ع switch. */
export const otherLocale: Locale = locale === 'fr' ? 'ar' : 'fr';

export function setLocale(next: Locale): void {
  try {
    localStorage.setItem(LOCALE_KEY, next);
  } catch {
    /* ignore */
  }
  window.location.reload();
}
