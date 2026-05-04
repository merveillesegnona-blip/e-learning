import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import logo from "@/assets/logo.png";
import { getSession, saveSession } from "@/lib/matiere";

const Connexion = () => {
  const navigate = useNavigate();
  const [showPwd, setShowPwd] = useState(false);
  const [identifiant, setIdentifiant] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifiant.trim() || !password.trim()) {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    // ─────────────────────────────────────────────────────────────────
    // TODO Supabase : remplacer ce bloc par l'appel API réel
    //   const { data } = await supabase.from('students')
    //     .select('*').eq('id', identifiant).single()
    //   if (!data) { setError("Identifiant introuvable."); return; }
    //   saveSession({ id: data.id, nom: data.nom, prenom: data.prenom,
    //                 serie: data.serie, etablissement: data.etablissement });
    // ─────────────────────────────────────────────────────────────────

    // ✅ Mode simulation : si l'étudiant vient de s'inscrire, sa session
    // existe déjà dans le localStorage. Sinon on crée une session de démo.
    const existing = getSession();
    if (!existing) {
      saveSession({
        id: identifiant.toUpperCase(),
        nom: "ADJANOHOUN",
        prenom: "Kossi",
        serie: "D",
        etablissement: "CEG Le Nokoué",
      });
    }

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero px-6 py-4">
        <Link to="/" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" /> Retour
        </Link>
      </div>

      <div className="max-w-md mx-auto px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-8">
            <img src={logo} alt="" className="w-16 h-16 mx-auto rounded-xl mb-4" width={64} height={64} />
            <h1 className="font-heading font-bold text-2xl text-foreground">Connexion</h1>
            <p className="text-muted-foreground mt-1">Content de te revoir ! 👋</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <div>
              <Label>Identifiant unique</Label>
              <Input
                value={identifiant}
                onChange={(e) => { setIdentifiant(e.target.value); setError(""); }}
                placeholder="ex : FE-A1B2C3D4"
                className="mt-1"
              />
            </div>

            <div>
              <Label>Mot de passe</Label>
              <div className="relative mt-1">
                <Input
                  type={showPwd ? "text" : "password"}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(""); }}
                  placeholder="Ton mot de passe"
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" variant="hero" size="lg" className="w-full">
              Se connecter
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Pas encore inscrit ? <Link to="/inscription" className="text-primary font-semibold hover:underline">S'inscrire</Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Connexion;
