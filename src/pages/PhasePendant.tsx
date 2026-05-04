import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, AlertTriangle, Heart, BookOpen } from "lucide-react";
import logo from "@/assets/logo.png";
import { getSession, MATIERES_PAR_SERIE, SERIE_LABELS } from "@/lib/matiere";

const conseils = [
  { icon: "😴", text: "Dors bien la veille de l'examen — minimum 7h de sommeil." },
  { icon: "📝", text: "Lis l'intégralité du sujet avant de commencer à rédiger." },
  { icon: "⏰", text: "Gère ton temps : répartis les minutes par exercice." },
  { icon: "🧘", text: "Respire profondément si tu te sens stressé(e)." },
];

const erreurs = [
  "Ne pas lire les consignes en entier",
  "Négliger les matières à faible coefficient",
  "Paniquer devant un sujet inconnu",
  "Oublier de vérifier ses réponses",
];

const citations = [
  "« Le succès n'est pas définitif, l'échec n'est pas fatal : c'est le courage de continuer qui compte. » — Churchill",
  "« Crois en toi. Tu es plus fort(e) que tu ne le penses. »",
  "« Chaque expert a d'abord été un débutant. »",
];

const PhasePendant = () => {
  // ✅ Série depuis la session — jamais codée en dur
  const session = getSession();
  const studentSerie = session?.serie ?? "D";
  // ✅ Fiches = matières de la série de l'étudiant
  const fiches = MATIERES_PAR_SERIE[studentSerie] ?? MATIERES_PAR_SERIE["D"];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-emerald px-4 py-3 flex items-center gap-3 sticky top-0 z-40">
        <Link to="/dashboard" className="text-secondary-foreground/70 hover:text-secondary-foreground">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <img src={logo} alt="" className="w-7 h-7 rounded-lg" width={28} height={28} />
        <span className="font-heading font-semibold text-secondary-foreground">Pendant mon Bac</span>
      </div>

      <div className="bg-gradient-emerald/10 px-4 py-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <Sparkles className="w-10 h-10 text-emerald mx-auto mb-2" />
          <h2 className="font-heading font-bold text-xl text-foreground">Tu es prêt(e) ! 💪</h2>
          <p className="text-muted-foreground text-sm mt-1">Tout le travail que tu as fait va payer. Fais-toi confiance !</p>
          <p className="text-xs font-semibold text-muted-foreground mt-1">{SERIE_LABELS[studentSerie]}</p>
        </motion.div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-8">
        {/* ✅ Fiches filtrées automatiquement par série */}
        <section>
          <h3 className="font-heading font-bold text-lg mb-1 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald" /> Fiches de révision express
          </h3>
          <p className="text-xs text-muted-foreground mb-4">{fiches.length} matières · {SERIE_LABELS[studentSerie]}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {fiches.map((f) => (
              <div key={f} className="bg-card rounded-xl p-4 shadow-card text-center hover:shadow-card-hover transition-all cursor-pointer">
                <p className="font-heading font-semibold text-sm text-foreground">{f}</p>
                <p className="text-xs text-muted-foreground mt-1">Fiche résumée</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
            <Heart className="w-5 h-5 text-emerald" /> Conseils pratiques
          </h3>
          <div className="space-y-3">
            {conseils.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }} className="bg-card rounded-xl p-4 shadow-card flex items-center gap-3">
                <span className="text-2xl">{c.icon}</span>
                <p className="text-sm text-foreground">{c.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-gold" /> Erreurs courantes à éviter
          </h3>
          <div className="bg-gold/5 border border-gold/20 rounded-2xl p-5">
            <ul className="space-y-2">
              {erreurs.map((e, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                  <span className="text-destructive font-bold">✗</span> {e}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h3 className="font-heading font-bold text-lg mb-4">✨ Motivation</h3>
          <div className="space-y-3">
            {citations.map((c, i) => (
              <div key={i} className="bg-gradient-emerald rounded-xl p-5 text-secondary-foreground text-sm italic font-body">{c}</div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default PhasePendant;
