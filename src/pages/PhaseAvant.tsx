import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import logo from "@/assets/logo.png";
import { getSession, MATIERES_PAR_SERIE, SERIE_LABELS } from "@/lib/matiere";

const Bienvenue = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const nom = (location.state as any)?.nom || "Cher(e) élève";
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-2xl p-8 max-w-lg w-full shadow-card"
      >
        <div className="text-center mb-6">
          <img src={logo} alt="" className="w-16 h-16 mx-auto rounded-xl mb-4" width={64} height={64} />
          <h1 className="font-heading font-bold text-2xl text-foreground mb-2">
            Bienvenue, {nom} ! 🎉
          </h1>
          <p className="text-muted-foreground">
            Nous sommes ravis de t'accueillir sur <strong>Facilitar Educar</strong>. Ta réussite au Bac est notre priorité !
          </p>
        </div>

        <div className="bg-muted rounded-xl p-4 mb-6 max-h-60 overflow-y-auto text-sm text-muted-foreground space-y-3">
          <h3 className="font-heading font-semibold text-foreground">Politique de confidentialité</h3>
          <p>Bienvenue sur Facilitar Educar. En utilisant notre plateforme, vous acceptez les conditions suivantes :</p>
          <p><strong>1. Collecte des données :</strong> Nous collectons uniquement les informations nécessaires à votre inscription et au suivi pédagogique (nom, prénom, série, établissement, email optionnel).</p>
          <p><strong>2. Utilisation :</strong> Vos données sont utilisées exclusivement pour vous fournir un accompagnement scolaire personnalisé et gérer votre abonnement.</p>
          <p><strong>3. Protection :</strong> Vos données sont protégées et ne sont jamais partagées avec des tiers sans votre consentement.</p>
          <p><strong>4. Contenu :</strong> Les cours, vidéos et ebooks sont protégés par le droit d'auteur. Toute reproduction ou téléchargement non autorisé est interdit.</p>
          <p><strong>5. Paiement :</strong> Les abonnements sont gérés via des opérateurs de paiement mobile sécurisés. Aucune information bancaire n'est stockée sur notre plateforme.</p>
          <p><strong>6. Droit de retrait :</strong> Vous pouvez demander la suppression de vos données à tout moment en contactant notre support.</p>
        </div>

        <div className="flex items-start gap-3 mb-6">
          <Checkbox
            id="accept"
            checked={accepted}
            onCheckedChange={(c) => setAccepted(c === true)}
            className="mt-0.5"
          />
          <label htmlFor="accept" className="text-sm text-foreground cursor-pointer">
            J'ai lu et j'accepte la politique de confidentialité et les conditions générales d'utilisation.
          </label>
        </div>

        <Button
          variant="hero"
          size="lg"
          className="w-full"
          disabled={!accepted}
          onClick={() => navigate("/paiement")}
        >
          Continuer vers le paiement
        </Button>
      </motion.div>
    </div>
  );
};

export default Bienvenue;
