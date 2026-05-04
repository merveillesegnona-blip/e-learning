import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BookOpen, Star, Rocket, Video, MessageSquare, LogOut, User, Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
import { getSession, clearSession, SERIE_LABELS } from "@/lib/matiere";

interface Phase {
  id: string;
  title: string;
  icon: typeof BookOpen;
  gradient: string;
  glow: string;
  route: string;
  locked: boolean;
  description: string;
}

const phases: Phase[] = [
  {
    id: "avant",
    title: "Avant le Bac",
    icon: BookOpen,
    gradient: "bg-gradient-violet",
    glow: "glow-violet",
    route: "/phase/avant",
    locked: false,
    description: "Cours, vidéos, quiz et forum pour maîtriser chaque matière.",
  },
  {
    id: "pendant",
    title: "Pendant mon Bac",
    icon: Star,
    gradient: "bg-gradient-emerald",
    glow: "glow-emerald",
    route: "/phase/pendant",
    locked: true,
    description: "Fiches de révision, conseils et motivation pour le jour J.",
  },
  {
    id: "apres",
    title: "Après mon Bac",
    icon: Rocket,
    gradient: "bg-gradient-gold",
    glow: "glow-gold",
    route: "/phase/apres",
    locked: true,
    description: "Orientation, formations certifiantes et accompagnement université.",
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ Données lues depuis la session — se mettent à jour automatiquement
  // selon la filière choisie lors de l'inscription. Jamais codées en dur.
  const session = getSession();
  const student = {
    nom:        session ? `${session.prenom} ${session.nom}` : "Étudiant",
    id:         session?.id ?? "—",
    serie:      session?.serie ?? "—",
    // ✅ Label complet de la série ex: "Série D – SVT"
    serieLabel: session?.serie ? SERIE_LABELS[session.serie] ?? `Série ${session.serie}` : "—",
    abonnement: "Actif",
    expiration: "15/07/2025",
  };

  const handleLogout = () => {
    clearSession();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header — identique à l'original */}
      <header className="bg-gradient-hero sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-3 lg:px-8">
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className="w-8 h-8 rounded-lg" width={32} height={32} />
            <span className="font-heading font-bold text-primary-foreground hidden sm:inline">Facilitar Educar</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/direct">
              <Button variant="outline-light" size="sm"><Video className="w-4 h-4" /> <span className="hidden sm:inline">Prochain direct</span></Button>
            </Link>
            <Link to="/parent">
              <Button variant="outline-light" size="sm"><User className="size-4" /> <span className="hidden sm:inline">Ajouter un parent</span></Button>
            </Link>
            <Link to="/forum">
              <Button variant="outline-light" size="sm"><MessageSquare className="w-4 h-4" /> <span className="hidden sm:inline">Forum</span></Button>
            </Link>
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden text-primary-foreground">
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            {/* ✅ Déconnexion efface la session */}
            <Button variant="outline-light" size="sm" className="hidden lg:flex" onClick={handleLogout}>
              <LogOut className="w-4 h-4" /> Déconnexion
            </Button>
          </div>
        </div>
        {menuOpen && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} className="px-4 pb-4 lg:hidden">
            <Button variant="outline-light" size="sm" className="w-full" onClick={handleLogout}>
              <LogOut className="w-4 h-4" /> Déconnexion
            </Button>
          </motion.div>
        )}
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 lg:px-8 lg:py-10">

        {/* ✅ Carte étudiant — nom et série depuis la session, automatiques */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl p-6 shadow-card mb-8">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-gradient-violet rounded-xl flex items-center justify-center flex-shrink-0">
              <User className="w-7 h-7 text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              {/* ✅ Nom complet depuis session */}
              <h2 className="font-heading font-bold text-xl text-foreground truncate">{student.nom}</h2>
              <p className="text-muted-foreground text-sm">
                ID : <span className="font-mono font-semibold text-primary">{student.id}</span>
              </p>
              {/* ✅ Série complète depuis session — ex: "Série D – SVT" */}
              <p className="text-sm font-semibold text-foreground mt-0.5">{student.serieLabel}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center gap-1 bg-emerald/10 text-emerald px-3 py-1 rounded-full text-xs font-semibold">
                  <span className="w-2 h-2 bg-emerald rounded-full animate-pulse-glow" /> {student.abonnement}
                </span>
                <span className="text-xs text-muted-foreground">Expire le {student.expiration}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Phase Cards — identiques à l'original */}
        <div className="space-y-4">
          {phases.map((phase, i) => (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {phase.locked ? (
                <div className={`${phase.gradient} rounded-2xl p-6 opacity-60 relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-foreground/20 backdrop-blur-sm flex items-center justify-center p-6">
                    <div className="bg-card rounded-xl p-4 text-center max-w-sm shadow-card">
                      <span className="text-3xl mb-2 block">🔒</span>
                      <p className="text-sm text-muted-foreground">
                        Espace inaccessible pour le moment. Vous aurez accès à cette phase dès que le moment sera venu, afin d'assurer votre suivi complet. Merci !
                      </p>
                    </div>
                  </div>
                  <phase.icon className="w-10 h-10 text-primary-foreground mb-3" />
                  <h3 className="font-heading font-bold text-xl text-primary-foreground">{phase.title}</h3>
                  <p className="text-primary-foreground/70 text-sm mt-1">{phase.description}</p>
                </div>
              ) : (
                <Link to={phase.route}>
                  <div className={`${phase.gradient} rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer`}>
                    <phase.icon className="w-10 h-10 text-primary-foreground mb-3" />
                    <h3 className="font-heading font-bold text-xl text-primary-foreground">{phase.title}</h3>
                    <p className="text-primary-foreground/70 text-sm mt-1">{phase.description}</p>
                    <span className="inline-block mt-3 text-primary-foreground/90 text-sm font-semibold">Accéder →</span>
                  </div>
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
