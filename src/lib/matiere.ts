// ================================================================
//  src/lib/matieres.ts
//  SOURCE DE VÉRITÉ UNIQUE — Filières et matières officielles
//  ✅ EPS supprimée partout
//  ✅ Filières officielles : A1, A2, B, C, D, E, F2
//
//  Ce fichier est importé par :
//  → Inscription.tsx  (aperçu matières + saveSession)
//  → Connexion.tsx    (saveSession au login)
//  → Dashboard.tsx    (getSession → nom + série)
//  → PhaseAvant.tsx   (getSession → matières de la série)
//  → PhasePendant.tsx (getSession → fiches de révision)
//  → Parent.tsx       (getSession → infos élève)
// ================================================================

export interface StudentSession {
  id: string;
  nom: string;
  prenom: string;
  serie: string;
  etablissement: string;
  email?: string;
}

export interface MatiereConfig {
  id: string;
  name: string;
  icon: string;
  lessons: number;
  progress: number;
  color: string;
  barColor: string;
}

// ── Labels affichés dans les selects et partout dans le site ────
export const SERIE_LABELS: Record<string, string> = {
  A1: "Série A1 – Littéraire",
  A2: "Série A2 – Littéraire",
  B:  "Série B – Économie",
  C:  "Série C – Scientifique",
  D:  "Série D – SVT",
  E:  "Série E – Technique",
  F2: "Série F2 – Électronique",
};

// ── Matières par filière (sans EPS) ─────────────────────────────
export const MATIERES_PAR_SERIE: Record<string, string[]> = {
  A1: ["Français", "Philosophie", "Histoire-Géographie", "Anglais (LV1)", "LV2", "Mathématiques"],
  A2: ["Français", "Philosophie", "Histoire-Géographie", "Anglais (LV1)", "Mathématiques", "Économie / Sociologie"],
  B:  ["Français", "Philosophie", "Histoire-Géographie", "Anglais (LV1)", "Mathématiques", "Sciences économiques", "Statistiques"],
  C:  ["Mathématiques", "Physique-Chimie", "Philosophie", "Histoire-Géographie", "Anglais"],
  D:  ["SVT", "Physique-Chimie", "Mathématiques", "Philosophie", "Histoire-Géographie", "Anglais"],
  E:  ["Mathématiques", "Physique-Chimie-Technologie", "Technologie industrielle", "Français", "Anglais", "Philosophie", "Législation professionnelle"],
  F2: ["Électronique", "Physique appliquée", "Mathématiques", "Technologie électronique", "Français", "Anglais", "Philosophie", "Informatique"],
};

// ── Métadonnées visuelles par matière (icône, couleur, nb cours) ─
const MATIERE_META: Record<string, { icon: string; color: string; barColor: string; lessons: number }> = {
  "Français":                      { icon: "📖", color: "bg-gradient-violet",  barColor: "bg-accent",    lessons: 9  },
  "Philosophie":                   { icon: "💭", color: "bg-gradient-emerald", barColor: "bg-primary",   lessons: 7  },
  "Histoire-Géographie":           { icon: "🌍", color: "bg-gradient-violet",  barColor: "bg-primary",   lessons: 11 },
  "Anglais (LV1)":                 { icon: "🇬🇧", color: "bg-gradient-gold",    barColor: "bg-secondary", lessons: 8  },
  "Anglais":                       { icon: "🇬🇧", color: "bg-gradient-gold",    barColor: "bg-secondary", lessons: 8  },
  "LV2":                           { icon: "🗣️", color: "bg-gradient-emerald", barColor: "bg-secondary", lessons: 7  },
  "Mathématiques":                 { icon: "📐", color: "bg-gradient-violet",  barColor: "bg-primary",   lessons: 12 },
  "Économie / Sociologie":         { icon: "📊", color: "bg-gradient-gold",    barColor: "bg-accent",    lessons: 8  },
  "Sciences économiques":          { icon: "📈", color: "bg-gradient-gold",    barColor: "bg-accent",    lessons: 9  },
  "Statistiques":                  { icon: "🔢", color: "bg-gradient-emerald", barColor: "bg-secondary", lessons: 6  },
  "Physique-Chimie":               { icon: "⚗️",  color: "bg-gradient-emerald", barColor: "bg-secondary", lessons: 10 },
  "SVT":                           { icon: "🌿", color: "bg-gradient-gold",    barColor: "bg-secondary", lessons: 8  },
  "Physique-Chimie-Technologie":   { icon: "⚙️",  color: "bg-gradient-emerald", barColor: "bg-secondary", lessons: 10 },
  "Technologie industrielle":      { icon: "🏭", color: "bg-gradient-violet",  barColor: "bg-primary",   lessons: 9  },
  "Législation professionnelle":   { icon: "⚖️",  color: "bg-gradient-gold",    barColor: "bg-accent",    lessons: 6  },
  "Électronique":                  { icon: "🔌", color: "bg-gradient-emerald", barColor: "bg-secondary", lessons: 10 },
  "Physique appliquée":            { icon: "⚡", color: "bg-gradient-violet",  barColor: "bg-primary",   lessons: 10 },
  "Technologie électronique":      { icon: "💡", color: "bg-gradient-gold",    barColor: "bg-accent",    lessons: 9  },
  "Informatique":                  { icon: "💻", color: "bg-gradient-emerald", barColor: "bg-secondary", lessons: 10 },
};

// ── Retourne la liste MatiereConfig[] pour une série donnée ─────
export function getMatieresForSerie(serie: string): MatiereConfig[] {
  const noms = MATIERES_PAR_SERIE[serie] ?? MATIERES_PAR_SERIE["D"];
  return noms.map((name) => {
    const meta = MATIERE_META[name] ?? {
      icon: "📘", color: "bg-gradient-violet", barColor: "bg-primary", lessons: 8,
    };
    return {
      id: name.toLowerCase().replace(/[^a-z0-9]/g, "-"),
      name,
      icon: meta.icon,
      lessons: meta.lessons,
      progress: 0,
      color: meta.color,
      barColor: meta.barColor,
    };
  });
}

// ── Gestion session localStorage (remplacé par Supabase plus tard) ─
const SESSION_KEY = "fe_student";

export function saveSession(data: StudentSession): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(data));
}

export function getSession(): StudentSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StudentSession;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}