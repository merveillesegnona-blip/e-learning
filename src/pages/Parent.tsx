import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User, Mail, Send, CheckCircle2, Lock, Eye, BarChart3, Bell, Calendar, BookOpen, X } from "lucide-react";
import logo from "@/assets/logo.png";

const permissions = [
  { allowed: true, icon: BarChart3, label: "Tableau de progression", desc: "Scores, évolution et temps de connexion" },
  { allowed: true, icon: Bell, label: "Rapports hebdomadaires", desc: "Résumé automatique envoyé par email" },
  { allowed: true, icon: Calendar, label: "Calendrier des sessions", desc: "Directs à venir et sessions passées" },
  { allowed: false, icon: BookOpen, label: "Cours et exercices", desc: "Réservé exclusivement à l'élève" },
];

const Parent = () => {
  const navigate = useNavigate();
  const student = { nom: "Kossi ADJANOHOUN", id: "FE-A1B2C3D4", serie: "D" };

  const [email, setEmail] = useState("");
  const [relation, setRelation] = useState("");
  const [emailError, setEmailError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const validateEmail = (val: string) => {
    if (!val) return "L'adresse email est requise.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return "Adresse email invalide.";
    return "";
  };

  const handleSubmit = async () => {
    const err = validateEmail(email);
    if (err) { setEmailError(err); return; }
    if (!relation) { setEmailError("Veuillez sélectionner le lien avec l'élève."); return; }
    setEmailError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <header className="bg-gradient-hero sticky top-0 z-50">
          <div className="flex items-center justify-between px-4 py-3 lg:px-8">
            <div className="flex items-center gap-3">
              <span className="font-heading font-bold text-primary-foreground hidden sm:inline">Facilitar Educar</span>
            </div>
          </div>
        </header>
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-2xl shadow-card p-10 max-w-md w-full text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.15 }}
              className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            </motion.div>
            <h2 className="font-heading font-bold text-2xl text-foreground mb-3">Invitation envoyée ! 🎉</h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-2">
              Un email a été envoyé à <span className="font-semibold text-foreground">{email}</span>.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              Le lien expire dans <span className="font-semibold text-amber-500">48 heures</span>.
            </p>
            <div className="bg-muted rounded-xl p-4 text-xs text-muted-foreground mb-8 text-left space-y-1">
              <p>📧 <strong>Email :</strong> {email}</p>
              <p>👤 <strong>Lien :</strong> {relation}</p>
              <p>🔒 <strong>Accès :</strong> Progression uniquement (lecture seule)</p>
            </div>
            <Button className="w-full" onClick={() => navigate("/dashboard")}>
              Retour au tableau de bord
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-hero sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-3 lg:px-8">
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className="w-8 h-8 rounded-lg" />
            <span className="font-heading font-bold text-primary-foreground hidden sm:inline">Facilitar Educar</span>
          </div>
          <Button variant="outline-light" size="sm" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Tableau de bord</span>
          </Button>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 py-8 lg:py-12">
        {/* Bouton retour */}
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="mb-6">
          <button
            onClick={() => navigate("/dashboard")}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Retour 
          </button>
        </motion.div>

        {/* Carte principale */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-card rounded-2xl shadow-card overflow-hidden"
        >
          {/* En-tête */}
          <div className="bg-gradient-violet px-6 py-7">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <span className="text-2xl">👨‍👩‍👧</span>
              </div>
              <div>
                <h1 className="font-heading font-bold text-xl text-primary-foreground">Ajouter un parent</h1>
                <p className="text-primary-foreground/70 text-sm">Invitation sécurisée par email</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Info box */}
            <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-4 flex gap-3">
              <Eye className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-700 dark:text-blue-300 leading-relaxed">
                <strong className="block mb-0.5">Comment ça fonctionne ?</strong>
                Votre parent reçoit un email avec un lien sécurisé qui l'amène directement sur votre page de progression.
              </div>
            </div>

            {/* Élève (lecture seule) */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-foreground">Élève concerné</label>
              <div className="flex items-center gap-3 bg-muted rounded-xl px-4 py-3 border border-border">
                <div className="w-8 h-8 bg-gradient-violet rounded-lg flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{student.nom}</p>
                  <p className="text-xs text-muted-foreground">ID : {student.id} · Série {student.serie}</p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-foreground">
                Email du parent / tuteur <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (emailError) setEmailError(""); }}
                  placeholder="exemple@gmail.com"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-background text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30 transition-colors ${
                    emailError ? "border-red-400" : "border-border focus:border-primary"
                  }`}
                />
              </div>
              <AnimatePresence>
                {emailError && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-red-500 flex items-center gap-1"
                  >
                    <X className="w-3 h-3" /> {emailError}
                  </motion.p>
                )}
              </AnimatePresence>
              <p className="text-xs text-muted-foreground">⚠️ Vérifiez bien l'adresse — le lien est personnel et unique.</p>
            </div>

            {/* Relation */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-foreground">
                Lien avec l'élève <span className="text-red-500">*</span>
              </label>
              <select
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              >
                <option value="">— Sélectionner —</option>
                <option value="Père / Mère">Père / Mère</option>
                <option value="Tuteur légal">Tuteur légal</option>
                <option value="Grand-parent">Grand-parent</option>
                <option value="Oncle / Tante">Oncle / Tante</option>
                <option value="Autre">Autre</option>
              </select>
            </div>

            {/* Permissions */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-foreground">Accès accordé à votre parent :</p>
              <div className="rounded-xl border border-border overflow-hidden divide-y divide-border">
                {permissions.map((p) => (
                  <div key={p.label} className={`flex items-center gap-3 px-4 py-3 ${p.allowed ? "bg-card" : "bg-muted/50"}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${p.allowed ? "bg-emerald-100 dark:bg-emerald-900/30" : "bg-muted"}`}>
                      {p.allowed
                        ? <p.icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        : <Lock className="w-4 h-4 text-muted-foreground" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold ${p.allowed ? "text-foreground" : "text-muted-foreground line-through"}`}>{p.label}</p>
                      <p className="text-xs text-muted-foreground">{p.desc}</p>
                    </div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${p.allowed ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400" : "bg-muted text-muted-foreground"}`}>
                      {p.allowed ? "✓ Autorisé" : "🔒 Bloqué"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bouton */}
            <Button className="w-full gap-2 py-6 text-base font-bold" onClick={handleSubmit} disabled={loading}>
              {loading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
                  />
                  Envoi en cours…
                </>
              ) : (
                <><Send className="w-4 h-4" /> Envoyer l'invitation par email</>
              )}
            </Button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Parent;