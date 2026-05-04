import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Eye, EyeOff, BookOpen } from "lucide-react";
import logo from "@/assets/logo.png";
import { MATIERES_PAR_SERIE, SERIE_LABELS, saveSession } from "@/lib/matiere";

const SERIES = Object.keys(SERIE_LABELS); // ["A1","A2","B","C","D","E","F2"]

const generateId = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let id = "FE-";
  for (let i = 0; i < 8; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
};

const Inscription = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<"form" | "success">("form");
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [generatedId, setGeneratedId] = useState("");
  const [form, setForm] = useState({
    nom: "", prenom: "", serie: "", etablissement: "", email: "", password: "", confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ✅ Matières déduites automatiquement de la série choisie
  const matieresDeLaSerie = form.serie ? MATIERES_PAR_SERIE[form.serie] : [];

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.nom.trim()) errs.nom = "Nom requis";
    if (!form.prenom.trim()) errs.prenom = "Prénom requis";
    if (!form.serie) errs.serie = "Série requise";
    if (!form.etablissement.trim()) errs.etablissement = "Établissement requis";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Email invalide";
    if (form.password.length < 6) errs.password = "6 caractères minimum";
    if (form.password !== form.confirmPassword) errs.confirmPassword = "Les mots de passe ne correspondent pas";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const uid = generateId();
    setGeneratedId(uid);
    // ✅ Sauvegarde session dès l'inscription — disponible dans tout le site
    saveSession({ id: uid, nom: form.nom, prenom: form.prenom, serie: form.serie, etablissement: form.etablissement, email: form.email });
    setStep("success");
  };

  const update = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));

  if (step === "success") {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-card rounded-2xl p-8 max-w-md w-full text-center shadow-card"
        >
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="font-heading font-bold text-2xl mb-2 text-foreground">Inscription réussie !</h2>
          <p className="text-muted-foreground mb-4">Ton identifiant unique :</p>
          <div className="bg-muted rounded-xl p-4 mb-4">
            <p className="font-heading font-black text-3xl text-primary tracking-wider">{generatedId}</p>
            <p className="text-xs text-muted-foreground mt-1">Note-le précieusement, tu en auras besoin pour te connecter.</p>
          </div>
          {/* ✅ Récapitulatif des matières de la série */}
          <div className="bg-muted rounded-xl p-4 mb-6 text-left">
            <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" />
              Tes matières — {SERIE_LABELS[form.serie]}
            </p>
            <div className="flex flex-wrap gap-2">
              {MATIERES_PAR_SERIE[form.serie].map((m) => (
                <span key={m} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">{m}</span>
              ))}
            </div>
          </div>
          <Button variant="hero" size="lg" className="w-full"
            onClick={() => navigate("/bienvenue", { state: { uid: generatedId, nom: form.prenom, serie: form.serie } })}>
            Continuer
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero px-6 py-4">
        <Link to="/" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" /> Retour
        </Link>
      </div>

      <div className="max-w-lg mx-auto px-6 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <img src={logo} alt="" className="w-10 h-10 rounded-lg" width={40} height={40} />
            <h1 className="font-heading font-bold text-2xl text-foreground">Créer ton compte</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Nom complet</Label>
                <Input value={form.nom} onChange={(e) => update("nom", e.target.value)} placeholder="ADJANOHOUN" className="mt-1" />
                {errors.nom && <p className="text-destructive text-xs mt-1">{errors.nom}</p>}
              </div>
              <div>
                <Label>Prénom</Label>
                <Input value={form.prenom} onChange={(e) => update("prenom", e.target.value)} placeholder="Kossi" className="mt-1" />
                {errors.prenom && <p className="text-destructive text-xs mt-1">{errors.prenom}</p>}
              </div>
            </div>

            {/* ✅ Filières officielles A1, A2, B, C, D, E, F2 */}
            <div>
              <Label>Filière (série)</Label>
              <Select value={form.serie} onValueChange={(v) => update("serie", v)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Sélectionner ta filière" />
                </SelectTrigger>
                <SelectContent>
                  {SERIES.map((s) => (
                    <SelectItem key={s} value={s}>{SERIE_LABELS[s]}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.serie && <p className="text-destructive text-xs mt-1">{errors.serie}</p>}
            </div>

            {/* ✅ Aperçu des matières dès qu'une filière est choisie */}
            {form.serie && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="bg-muted rounded-xl p-4">
                <p className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" /> Matières de ta filière :
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {matieresDeLaSerie.map((m) => (
                    <span key={m} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">{m}</span>
                  ))}
                </div>
              </motion.div>
            )}

            <div>
              <Label>Établissement scolaire</Label>
              <Input value={form.etablissement} onChange={(e) => update("etablissement", e.target.value)} placeholder="CEG Le Nokoué" className="mt-1" />
              {errors.etablissement && <p className="text-destructive text-xs mt-1">{errors.etablissement}</p>}
            </div>

            <div>
              <Label>Email <span className="text-muted-foreground">(optionnel — pour le reçu de paiement)</span></Label>
              <Input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="ton.email@exemple.com" className="mt-1" />
              {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <Label>Mot de passe</Label>
              <div className="relative mt-1">
                <Input type={showPwd ? "text" : "password"} value={form.password} onChange={(e) => update("password", e.target.value)} placeholder="6 caractères minimum" />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-destructive text-xs mt-1">{errors.password}</p>}
            </div>

            <div>
              <Label>Confirmer le mot de passe</Label>
              <div className="relative mt-1">
                <Input type={showConfirm ? "text" : "password"} value={form.confirmPassword} onChange={(e) => update("confirmPassword", e.target.value)} placeholder="Confirme ton mot de passe" />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.confirmPassword && <p className="text-destructive text-xs mt-1">{errors.confirmPassword}</p>}
            </div>

            <Button type="submit" variant="hero" size="lg" className="w-full">S'inscrire</Button>

            <p className="text-center text-sm text-muted-foreground">
              Déjà inscrit ? <Link to="/connexion" className="text-primary font-semibold hover:underline">Se connecter</Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Inscription;
export interface StudentSession {
  id: string;
  nom: string;
  prenom: string;
  serie: string;
  etablissement: string;
  email?: string;
}