import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Globe, Award, GraduationCap, Calendar, PlayCircle } from "lucide-react";
import logo from "@/assets/logo.png";

const orientations = [
  { pays: "🇫🇷 France", desc: "Campus France — Études en France" },
  { pays: "🇨🇦 Canada", desc: "Programmes universitaires canadiens" },
  { pays: "🇲🇦 Maroc", desc: "Universités et écoles marocaines" },
  { pays: "🌍 Autres", desc: "Bourses et opportunités internationales" },
];

const formations = [
  { name: "Graphisme & Design", icon: "🎨" },
  { name: "Microsoft Word", icon: "📝" },
  { name: "Microsoft Excel", icon: "📊" },
  { name: "Entrepreneuriat", icon: "🚀" },
  { name: "Utilisation de l'IA", icon: "🤖" },
];

const calendrier = [
  { date: "15 Juin 2025", event: "Dépôt dossier Campus France — 2ème vague" },
  { date: "1 Juillet 2025", event: "Concours ENAM — Cotonou" },
  { date: "15 Août 2025", event: "Inscription UAC — Session principale" },
  { date: "1 Sept 2025", event: "Concours EPAC — Abomey-Calavi" },
];

const PhaseApres = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-gold px-4 py-3 flex items-center gap-3 sticky top-0 z-40">
        <Link to="/dashboard" className="text-accent-foreground/70 hover:text-accent-foreground">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <img src={logo} alt="" className="w-7 h-7 rounded-lg" width={28} height={28} />
        <span className="font-heading font-semibold text-accent-foreground">Après mon Bac</span>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-8">
        {/* Orientation */}
        <section>
          <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-gold" /> Orientation internationale
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {orientations.map((o) => (
              <div key={o.pays} className="bg-card rounded-xl p-4 shadow-card hover:shadow-card-hover transition-all cursor-pointer">
                <p className="font-heading font-semibold text-foreground">{o.pays}</p>
                <p className="text-xs text-muted-foreground mt-1">{o.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mini-formations */}
        <section>
          <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-gold" /> Mini-formations certifiantes
          </h3>
          <div className="space-y-3">
            {formations.map((f, i) => (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-card rounded-xl p-4 shadow-card flex items-center gap-4 cursor-pointer hover:shadow-card-hover transition-all"
              >
                <span className="text-2xl">{f.icon}</span>
                <div className="flex-1">
                  <p className="font-heading font-semibold text-sm text-foreground">{f.name}</p>
                  <p className="text-xs text-muted-foreground">Avec certification</p>
                </div>
                <PlayCircle className="w-5 h-5 text-gold" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Calendrier */}
        <section>
          <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gold" /> Calendrier des échéances
          </h3>
          <div className="bg-card rounded-2xl shadow-card overflow-hidden">
            {calendrier.map((c, i) => (
              <div key={i} className={`flex items-center gap-4 p-4 ${i !== calendrier.length - 1 ? "border-b border-border" : ""}`}>
                <div className="bg-gradient-gold rounded-lg px-3 py-2 text-center min-w-[80px]">
                  <p className="text-xs text-accent-foreground font-semibold">{c.date.split(" ")[0]}</p>
                  <p className="text-xs text-accent-foreground/70">{c.date.split(" ").slice(1).join(" ")}</p>
                </div>
                <p className="text-sm text-foreground">{c.event}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Filières */}
        <section>
          <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-gold" /> Découvrir les filières
          </h3>
          <div className="bg-gradient-gold rounded-2xl p-6 text-center">
            <p className="text-accent-foreground/90 text-sm mb-3">Vidéos explicatives sur les filières universitaires et leurs débouchés professionnels.</p>
            <PlayCircle className="w-12 h-12 text-accent-foreground mx-auto opacity-80" />
          </div>
        </section>
      </main>
    </div>
  );
};

export default PhaseApres;
