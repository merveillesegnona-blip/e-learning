import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Video, Send, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo.png";

const Direct = () => {
  const { toast } = useToast();
  const [questions, setQuestions] = useState(["", "", ""]);
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    const filled = questions.filter((q) => q.trim());
    if (filled.length === 0) {
      toast({ title: "Erreur", description: "Saisis au moins une question.", variant: "destructive" });
      return;
    }
    setSent(true);
    toast({ title: "Questions envoyées !", description: `${filled.length} question(s) soumise(s) avec succès.` });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero px-4 py-3 flex items-center gap-3 sticky top-0 z-40">
        <Link to="/dashboard" className="text-primary-foreground/70 hover:text-primary-foreground">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <img src={logo} alt="" className="w-7 h-7 rounded-lg" width={28} height={28} />
        <span className="font-heading font-semibold text-primary-foreground">Prochain Direct</span>
      </div>

      <main className="max-w-lg mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Direct info */}
          <div className="bg-card rounded-2xl p-6 shadow-card mb-6 text-center">
            <Video className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="font-heading font-bold text-xl text-foreground mb-4">Prochain Direct Live</h2>
            <div className="space-y-2 text-sm">
              <div className="bg-muted rounded-lg p-3 flex justify-between">
                <span className="text-muted-foreground">Matière</span>
                <span className="font-semibold text-foreground">Mathématiques</span>
              </div>
              <div className="bg-muted rounded-lg p-3 flex justify-between">
                <span className="text-muted-foreground">Notion</span>
                <span className="font-semibold text-foreground">Les suites numériques</span>
              </div>
              <div className="bg-muted rounded-lg p-3 flex justify-between">
                <span className="text-muted-foreground">Jour</span>
                <span className="font-semibold text-foreground">Samedi 19 Avril 2025</span>
              </div>
              <div className="bg-muted rounded-lg p-3 flex justify-between">
                <span className="text-muted-foreground">Heure</span>
                <span className="font-semibold text-foreground">15h00 (GMT+1)</span>
              </div>
            </div>
          </div>

          {/* Questions */}
          <div className="bg-card rounded-2xl p-6 shadow-card">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-4">
              📝 Soumets tes questions (max 3)
            </h3>
            {sent ? (
              <div className="text-center py-6">
                <Check className="w-12 h-12 text-emerald mx-auto mb-3" />
                <p className="font-heading font-semibold text-foreground">Questions envoyées !</p>
                <p className="text-sm text-muted-foreground mt-1">Tes questions seront traitées pendant le direct.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {[0, 1, 2].map((i) => (
                  <div key={i}>
                    <Label>Question {i + 1} {i > 0 && <span className="text-muted-foreground">(optionnel)</span>}</Label>
                    <Input
                      value={questions[i]}
                      onChange={(e) => {
                        const q = [...questions];
                        q[i] = e.target.value;
                        setQuestions(q);
                      }}
                      placeholder="Ta question..."
                      className="mt-1"
                    />
                  </div>
                ))}
                <Button variant="hero" size="lg" className="w-full" onClick={handleSend}>
                  <Send className="w-4 h-4" /> Envoyer mes questions
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Direct;
