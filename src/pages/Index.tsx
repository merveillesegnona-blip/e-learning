import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BookOpen,
  GraduationCap,
  Rocket,
  Star,
  Users,
  Zap,
  Shield,
  Smartphone,
  UserPlus,
  CreditCard,
  PlayCircle,
  TrendingUp,
  Video,
  FileText,
  Trophy,
  Radio,
  BarChart3,
  Heart,
  Check,
  Quote,
  ArrowRight,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex flex-col overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30"
          width={1920}
          height={1080}
        />

        {/* Nav */}
        <nav className="relative z-10 flex items-center justify-between px-6 py-4 lg:px-12">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Facilitar Educar"
              className="w-10 h-10 rounded-lg"
              width={40}
              height={40}
            />
            <span className="font-heading font-bold text-xl text-primary-foreground">
              Facilitar Educar
            </span>
          </div>
          <div className="flex gap-3">
            <Link to="/connexion">
              <Button variant="outline-light" size="sm">
                Se connecter
              </Button>
            </Link>
            <Link to="/inscription">
              <Button variant="gold" size="sm">
                S'inscrire
              </Button>
            </Link>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pb-20 pt-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.img
              src={logo}
              alt="Facilitar Educar"
              className="w-24 h-24 mx-auto mb-6 rounded-2xl"
              width={96}
              height={96}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
            />
            <h1 className="font-heading font-black text-4xl md:text-6xl lg:text-7xl text-primary-foreground mb-4 leading-tight">
              Facilitar Educar
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/80 font-body mb-2">
              🎓 Nouvelle Aube Bac
            </p>
            <p className="text-lg md:text-xl text-primary-foreground/70 font-body mb-10 max-w-xl mx-auto">
              Ton succès au Bac commence ici. Prépare-toi, passe ton Bac et
              construis ton avenir avec confiance !
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/inscription">
                <Button variant="gold" size="xl" className="w-full sm:w-auto">
                  <Rocket className="w-5 h-5" />
                  S'inscrire maintenant
                </Button>
              </Link>
              <Link to="/connexion">
                <Button
                  variant="outline-light"
                  size="xl"
                  className="w-full sm:w-auto"
                >
                  Se connecter
                </Button>
              </Link>
            </div>

            {/* Reassurance badges */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-3 mt-8 text-sm"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 text-primary-foreground">
                <Shield className="w-4 h-4" />
                <span>Paiement sécurisé</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 text-primary-foreground">
                <Smartphone className="w-4 h-4" />
                <span>100% Mobile</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 text-primary-foreground">
                <span>🇧🇯</span>
                <span>Fait pour le Bénin</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/50"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center pt-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary-foreground/50" />
          </div>
        </motion.div>
      </section>

      {/* ===== 3 PHASES ===== */}
      <section className="py-20 px-6 lg:px-12 bg-muted/40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
            Un accompagnement en{" "}
            <span className="text-gradient-hero">3 phases</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            De la préparation à la réussite, nous t'accompagnons à chaque étape.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              icon: BookOpen,
              emoji: "📚",
              title: "Avant le Bac",
              desc: "Maîtrise chaque matière à ton rythme.",
              gradient: "bg-gradient-violet",
              status: "Disponible",
              available: true,
              features: [
                "Cours vidéo HD par matière",
                "Quiz interactifs gamifiés",
                "Forum d'entraide actif",
              ],
              link: "/Inscription",
            },
            {
              icon: Star,
              emoji: "⭐",
              title: "Pendant le Bac",
              desc: "Le coup de boost pour le jour J.",
              gradient: "bg-gradient-emerald",
              status: "Disponible",
              available: false,
              features: [
                "Fiches de révision express",
                "Conseils stratégie examen",
                "Motivation quotidienne",
              ],
              link: "/Inscription",
            },
            {
              icon: Rocket,
              emoji: "🚀",
              title: "Après le Bac",
              desc: "Construis ton avenir en confiance.",
              gradient: "bg-gradient-gold",
              status: "Bientôt disponible",
              available: false,
              features: [
                "Orientation post-Bac",
                "Formations certifiantes",
                "Préparation universitaire",
              ],
              link: "/Inscription",
            },
          ].map((phase, i) => (
            <motion.div
              key={phase.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative ${phase.gradient} rounded-3xl p-8 text-primary-foreground shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 overflow-hidden group`}
            >
              {/* Background emoji */}
              <div className="absolute -right-6 -top-6 text-[10rem] opacity-10 select-none pointer-events-none group-hover:scale-110 transition-transform duration-500">
                {phase.emoji}
              </div>

              {/* Animated badge */}
              <motion.div
                animate={
                  phase.available
                    ? { scale: [1, 1.05, 1] }
                    : { opacity: [0.7, 1, 0.7] }
                }
                transition={{ repeat: Infinity, duration: 2 }}
                className="relative inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-foreground/20 backdrop-blur-sm text-xs font-semibold mb-4"
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    phase.available ? "bg-white" : "bg-primary-foreground/60"
                  }`}
                />
                {phase.status}
              </motion.div>

              <phase.icon className="w-12 h-12 mb-4 opacity-90 relative" />
              <h3 className="relative font-heading font-bold text-2xl mb-2">
                {phase.title}
              </h3>
              <p className="relative opacity-80 leading-relaxed mb-6">
                {phase.desc}
              </p>

              <ul className="relative space-y-2 mb-6">
                {phase.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className="w-5 h-5 rounded-full bg-primary-foreground/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="opacity-95">{f}</span>
                  </li>
                ))}
              </ul>

              <Link to={phase.link} className="relative block">
                <Button
                  variant="outline-light"
                  size="sm"
                  className="w-full group/btn"
                >
                  Découvrir
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== POURQUOI ===== */}
      <section className="py-20 px-6 lg:px-12 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
            Pourquoi des milliers d'élèves{" "}
            <span className="text-gradient-hero">nous font confiance</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Une plateforme conçue pour ta réussite.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            {
              icon: Video,
              emoji: "🎥",
              title: "Vidéos HD protégées",
              desc: "Cours filmés par des enseignants qualifiés, accessibles à tout moment, sans téléchargement possible.",
              color: "bg-gradient-violet",
            },
            {
              icon: FileText,
              emoji: "📄",
              title: "Ebooks interactifs",
              desc: "Lecture en ligne sécurisée, capture d'écran bloquée pour protéger le contenu.",
              color: "bg-gradient-emerald",
            },
            {
              icon: Trophy,
              emoji: "⚡",
              title: "Quiz gamifiés",
              desc: "Testez vos connaissances après chaque cours. Gagnez des étoiles et suivez votre score.",
              color: "bg-gradient-gold",
            },
            {
              icon: Radio,
              emoji: "📡",
              title: "Lives interactifs",
              desc: "Sessions en direct avec vos encadreurs. Posez vos questions avant le live.",
              color: "bg-gradient-hero",
            },
            {
              icon: BarChart3,
              emoji: "📊",
              title: "Tableau de bord personnel",
              desc: "Suivez votre progression matière par matière avec des graphiques clairs.",
              color: "bg-gradient-violet",
            },
            {
              icon: Heart,
              emoji: "👨‍👩‍👧",
              title: "Espace parent",
              desc: "Ajoutez un parent ou tuteur qui peut suivre votre évolution académique à distance.",
              color: "bg-gradient-emerald",
            },
          ].map((adv, i) => (
            <motion.div
              key={adv.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="p-6 h-full hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-primary/20 group">
                <div
                  className={`w-14 h-14 ${adv.color} rounded-2xl flex items-center justify-center mb-4 shadow-card group-hover:scale-110 transition-transform`}
                >
                  <adv.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2 text-foreground">
                  {adv.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {adv.desc}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
     
      {/* ===== COMMENT ÇA MARCHE ===== */}
      <section className="py-20 px-6 lg:px-12 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
            Ton succès en{" "}
            <span className="text-gradient-hero">4 étapes simples</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            De l'inscription à la réussite, un parcours pensé pour toi.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-violet via-emerald to-gold opacity-30" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {[
              {
                num: "01",
                icon: UserPlus,
                title: "Inscris-toi",
                desc: "Crée ton compte en 2 minutes avec ton nom, ta série et ton établissement.",
                color: "bg-gradient-violet",
              },
              {
                num: "02",
                icon: CreditCard,
                title: "Choisis ton abonnement",
                desc: "Mensuel ou annuel, paiement via Moov Money, MTN MoMo, Celtis,My feda et plus.",
                color: "bg-gradient-emerald",
              },
              {
                num: "03",
                icon: PlayCircle,
                title: "Accède à ton espace",
                desc: "Cours vidéo HD, ebooks, quiz et fiches de révision organisés par matière.",
                color: "bg-gradient-gold",
              },
              {
                num: "04",
                icon: TrendingUp,
                title: "Progresse et réussis",
                desc: "Suis ta progression, participe aux lives, pose tes questions au forum.",
                color: "bg-gradient-hero",
              },
            ].map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <Card className="p-6 text-center h-full hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-primary/20">
                  <div
                    className={`w-20 h-20 mx-auto mb-4 ${step.color} rounded-2xl flex items-center justify-center shadow-card relative`}
                  >
                    <step.icon className="w-9 h-9 text-primary-foreground" />
                    <span className="absolute -top-2 -right-2 w-8 h-8 bg-card border-2 border-primary text-primary font-heading font-bold text-sm rounded-full flex items-center justify-center shadow-card">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-lg mb-2 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
        
      {/* ===== TÉMOIGNAGES ===== */}
      <section className="py-20 px-6 lg:px-12 bg-muted/40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
            Ce qu'ils <span className="text-gradient-hero">disent de nous</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Des élèves comme toi, qui ont réussi.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            {
              quote:
                "Grâce à Facilitar Educar, j'ai compris la chimie comme jamais. Les vidéos sont claires et les quiz m'ont vraiment aidé à mémoriser.",
              name: "Aïcha K.",
              meta: "Série D, Cotonou",
              accent: "bg-gradient-violet",
            },
            {
              quote:
                "Le forum est incroyable. J'ai posé une question à 22h et j'avais une réponse le lendemain matin. Merci !",
              name: "Rodrigue M.",
              meta: "Série C, Porto-Novo",
              accent: "bg-gradient-emerald",
            },
            {
              quote:
                "L'abonnement annuel vaut vraiment l'investissement. J'ai eu mon Bac avec mention grâce à cette plateforme.",
              name: "Fatoumata B.",
              meta: "Série A, Parakou",
              accent: "bg-gradient-gold",
            },
          ].map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-card-hover transition-all duration-300 relative overflow-hidden">
                <div
                  className={`absolute top-0 left-0 right-0 h-1 ${t.accent}`}
                />
                <Quote className="w-8 h-8 text-primary/20 mb-3" />
                <p className="text-foreground/90 leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-heading font-bold text-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.meta}</p>
                  </div>
                  <div className="flex text-accent">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-current"
                      />
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== TARIFS ===== */}
      <section className="py-20 px-6 lg:px-12 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
            Un investissement,{" "}
            <span className="text-gradient-hero">une réussite</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choisis la formule qui te convient.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Mensuel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 h-full hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border-2 border-border">
              <Badge variant="secondary" className="mb-4">
                Flexible
              </Badge>
              <h3 className="font-heading font-bold text-2xl text-foreground mb-2">
                Mensuel
              </h3>
              <div className="mb-6">
                <span className="font-heading font-black text-4xl text-foreground">
                  2 500
                </span>
                <span className="text-muted-foreground"> FCFA/mois</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Accès complet 30 jours",
                  "Toutes les phases débloquées",
                  "Support forum",
                  "Renouvellement libre",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>
              <Link to="/inscription" className="block">
                <Button variant="violet" size="lg" className="w-full">
                  Commencer
                </Button>
              </Link>
            </Card>
          </motion.div>

          {/* Annuel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 20px hsl(35 90% 55% / 0.3)",
                  "0 0 40px hsl(35 90% 55% / 0.5)",
                  "0 0 20px hsl(35 90% 55% / 0.3)",
                ],
              }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="rounded-lg h-full"
            >
              <Card className="p-8 h-full transition-all duration-300 hover:-translate-y-1 border-2 border-accent relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-gradient-gold text-accent-foreground px-4 py-1 text-xs font-heading font-bold rounded-bl-lg">
                  ⭐ Recommandé
                </div>
                <Badge className="mb-4 bg-gradient-gold text-accent-foreground border-transparent">
                  Économisez 10 000 FCFA
                </Badge>
                <h3 className="font-heading font-bold text-2xl text-foreground mb-2">
                  Annuel
                </h3>
                <div className="mb-6">
                  <span className="font-heading font-black text-4xl text-foreground">
                    20 000
                  </span>
                  <span className="text-muted-foreground"> FCFA/an</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {[
                    "Accès complet 365 jours",
                    "Toutes les phases",
                    "Support prioritaire",
                    "Économisez 10 000 FCFA",
                    "Certificats de formation inclus",
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-foreground/90">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/inscription" className="block">
                  <Button variant="gold" size="lg" className="w-full">
                    Commencer
                  </Button>
                </Link>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-20 px-6 lg:px-12 bg-muted/40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
            Questions <span className="text-gradient-hero">fréquentes</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tout ce que tu dois savoir avant de te lancer.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {[
              {
                q: "Comment me connecter si j'ai oublié mon identifiant ?",
                a: "Contactez le support via le forum ou WhatsApp.",
              },
              {
                q: "Peut-on se connecter sur plusieurs appareils ?",
                a: "Non, un seul appareil actif à la fois pour protéger votre compte.",
              },
              {
                q: "Les cours sont-ils téléchargeables ?",
                a: "Non, tout le contenu est en streaming sécurisé pour protéger les droits.",
              },
              {
                q: "Comment ajouter mon parent à mon tableau de bord ?",
                a: "Dans votre espace personnel, cliquez sur \"Ajouter un parent\" et renseignez son email.",
              },
              {
                q: "Mon abonnement expire, que se passe-t-il ?",
                a: "Vous êtes redirigé automatiquement vers la page de renouvellement avec un message d'expiration.",
              },
            ].map((item, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-card rounded-xl border border-border px-5 shadow-card"
              >
                <AccordionTrigger className="font-heading font-semibold text-left text-foreground hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="relative py-20 px-6 lg:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 opacity-20">
          <img
            src={heroBg}
            alt=""
            className="w-full h-full object-cover mix-blend-overlay"
            loading="lazy"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-3xl mx-auto text-center"
        >
          <h2 className="font-heading font-black text-3xl md:text-5xl text-primary-foreground mb-6 leading-tight">
            Commence ton voyage vers le succès dès aujourd'hui 🚀
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
            Rejoins la communauté Facilitar Educar et prépare ton Bac avec les
            meilleurs outils.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Link to="/inscription">
              <Button variant="gold" size="xl" className="w-full sm:w-auto">
                <Rocket className="w-5 h-5" />
                S'inscrire maintenant
              </Button>
            </Link>
            <Link to="/connexion">
              <Button
                variant="outline-light"
                size="xl"
                className="w-full sm:w-auto"
              >
                Se connecter
              </Button>
            </Link>
          </div>

          {/* Payment icons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <p className="w-full text-sm text-primary-foreground/70 mb-2">
              Paiements acceptés
            </p>
            {[
              { name: "Moov Money", color: "bg-blue-500" },
              { name: "MTN MoMo", color: "bg-yellow-500" },
              { name: "Celtis", color: "bg-indigo-500" },
              { name: "My Feda", color: "bg-green-500" },
            ].map((p) => (
              <div
                key={p.name}
                className="px-4 py-2 rounded-lg bg-primary-foreground/15 backdrop-blur-sm border border-primary-foreground/20 flex items-center gap-2"
              >
                <span className={`w-2 h-2 rounded-full ${p.color}`} />
                <span className="text-sm font-heading font-semibold text-primary-foreground">
                  {p.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gradient-hero py-12 px-6 text-center text-primary-foreground/70 border-t border-primary-foreground/10">
        <img
          src={logo}
          alt="Facilitar Educar"
          className="w-12 h-12 mx-auto mb-4 rounded-xl"
          width={48}
          height={48}
          loading="lazy"
        />
        <p className="font-heading font-bold text-lg text-primary-foreground mb-2">
          Facilitar Educar
        </p>
        <p className="text-sm">
          © 2026 Facilitar Educar — Nouvelle Aube Bac. Tous droits réservés.
        </p>
      </footer>
    </div>
  );
};

export default Index;
