import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Check, Smartphone } from "lucide-react";
import logo from "@/assets/logo.png";

const operators = [
  { name: "Moov Money", color: "bg-blue-600" },
  { name: "MTN MoMo", color: "bg-yellow-500" },
  { name: "Celtis", color: "bg-blue-400" },
  { name: "PayPal", color: "bg-blue-700" },
  { name: "Tap Tap Send", color: "bg-emerald" },
  { name: "BOA", color: "bg-red-600" },
  { name: "Ecobank", color: "bg-blue-500" },
  
];

const Paiement = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [operator, setOperator] = useState("");
  const [numero, setNumero] = useState("");
  const [confirmNumero, setConfirmNumero] = useState("");
  const [numError, setNumError] = useState("");
  const [plan, setPlan] = useState("");
  const [pin, setPin] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp] = useState(() => String(Math.floor(10000 + Math.random() * 90000)));
  const [countdown, setCountdown] = useState(180);
  const [otpError, setOtpError] = useState("");
  const [showPin, setShowPin] = useState(false);

  const formatTime = useCallback((s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  }, []);

  useEffect(() => {
    if (step !== 5 || countdown <= 0) return;
    const t = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [step, countdown]);

  const validateNumber = () => {
    const regex = /^01\d{8}$/;
    if (!regex.test(numero)) { setNumError("Format invalide (ex: 0158167146)"); return false; }
    if (numero !== confirmNumero) { setNumError("Les numéros ne correspondent pas"); return false; }
    setNumError("");
    return true;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero px-6 py-4 flex items-center gap-3">
        <button onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} className="text-primary-foreground/70 hover:text-primary-foreground">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-primary-foreground font-heading font-semibold">Paiement — Étape {step > 5 ? 5 : step}/5</span>
      </div>

      {/* Progress */}
      <div className="px-6 py-4">
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div className="h-full bg-gradient-hero rounded-full" animate={{ width: `${(Math.min(step, 5) / 5) * 100}%` }} />
        </div>
      </div>

      <div className="max-w-lg mx-auto px-6 py-6">
        <AnimatePresence mode="wait">
          {/* Step 1: Operator */}
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="font-heading font-bold text-xl mb-2">Sélectionne ton opérateur</h2>
              <p className="text-muted-foreground text-sm mb-6">Veuillez sélectionner votre opérateur de paiement pour accéder à toutes nos formations.</p>
              <div className="grid grid-cols-2 gap-3">
                {operators.map((op) => (
                  <button
                    key={op.name}
                    onClick={() => { setOperator(op.name); setStep(2); }}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 text-left font-heading font-semibold ${
                      operator === op.name ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className={`w-8 h-8 ${op.color} rounded-lg mb-2`} />
                    <span className="text-sm">{op.name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Phone number */}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="font-heading font-bold text-xl mb-6">Ton numéro {operator}</h2>
              <div className="space-y-4">
                <div>
                  <Label>Votre numéro</Label>
                  <Input value={numero} onChange={(e) => setNumero(e.target.value)} placeholder="ex : 0158167146" className="mt-1" />
                </div>
                <div>
                  <Label>Confirmer le numéro</Label>
                  <Input value={confirmNumero} onChange={(e) => setConfirmNumero(e.target.value)} placeholder="ex : 0158167146" className="mt-1" />
                </div>
                {numError && <p className="text-destructive text-sm">{numError}</p>}
                <Button variant="hero" size="lg" className="w-full" onClick={() => validateNumber() && setStep(3)}>
                  Continuer
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Plan */}
          {step === 3 && (
            <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="font-heading font-bold text-xl mb-6">Choisis ton abonnement</h2>
              <div className="space-y-4">
                <button
                  onClick={() => { setPlan("mensuel"); setStep(4); }}
                  className="w-full p-6 rounded-2xl border-2 border-border hover:border-primary bg-card shadow-card text-left transition-all"
                >
                  <p className="font-heading font-bold text-lg text-foreground">Abonnement Mensuel</p>
                  <p className="text-2xl font-heading font-black text-primary mt-1">2 000 FCFA<span className="text-sm font-normal text-muted-foreground">/mois</span></p>
                </button>
                <button
                  onClick={() => { setPlan("annuel"); setStep(4); }}
                  className="w-full p-6 rounded-2xl border-2 border-emerald bg-emerald/5 shadow-card text-left transition-all relative overflow-hidden"
                >
                  <div className="absolute top-2 right-2 bg-gradient-emerald text-secondary-foreground text-xs font-semibold px-2 py-1 rounded-lg">
                    -25%
                  </div>
                  <p className="font-heading font-bold text-lg text-foreground">Abonnement Annuel</p>
                  <p className="text-2xl font-heading font-black text-emerald mt-1">18 000 FCFA<span className="text-sm font-normal text-muted-foreground">/an</span></p>
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 4: PIN */}
          {step === 4 && (
            <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="text-center">
                <Smartphone className="w-16 h-16 text-primary mx-auto mb-4" />
                <h2 className="font-heading font-bold text-xl mb-2">Confirme le paiement</h2>
                <p className="text-muted-foreground text-sm mb-6">
                  Abonnement {plan} — {plan === "mensuel" ? "3 000" : " 20 000"} FCFA via {operator}
                </p>
                <div className="max-w-xs mx-auto">
                  <Label>Code PIN {operator}</Label>
                  <Input
                    type={showPin ? "text" : "password"}
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="Saisis ton code PIN"
                    className="mt-1 text-center text-lg tracking-[0.3em]"
                    maxLength={6}
                  />
                  <button type="button" onClick={() => setShowPin(!showPin)} className="text-xs text-primary mt-2">
                    {showPin ? "Masquer" : "Afficher"} le PIN
                  </button>
                </div>
                <Button variant="hero" size="lg" className="w-full mt-6" onClick={() => { if (pin.length >= 4) { setStep(5); alert(`Code OTP de test : ${generatedOtp}`); } }}>
                  Valider le paiement
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 5: OTP */}
          {step === 5 && (
            <motion.div key="s5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="text-center">
                <div className="text-5xl mb-4">📱</div>
                <h2 className="font-heading font-bold text-xl mb-2">Code de vérification</h2>
                <p className="text-muted-foreground text-sm mb-2">Un SMS avec un code à 5 chiffres a été envoyé à {numero}</p>
                <p className={`font-heading font-bold text-lg mb-6 ${countdown <= 30 ? "text-destructive" : "text-primary"}`}>
                  ⏱ {formatTime(countdown)}
                </p>
                {countdown <= 0 ? (
                  <p className="text-destructive font-semibold">Code expiré. Veuillez recommencer.</p>
                ) : (
                  <>
                    <Input
                      value={otp}
                      onChange={(e) => { setOtp(e.target.value); setOtpError(""); }}
                      placeholder="_ _ _ _ _"
                      className="text-center text-2xl tracking-[0.5em] font-heading max-w-xs mx-auto"
                      maxLength={5}
                    />
                    {otpError && <p className="text-destructive text-sm mt-2">{otpError}</p>}
                    <Button variant="hero" size="lg" className="w-full mt-6 max-w-xs mx-auto" onClick={() => {
                      if (otp === generatedOtp) navigate("/dashboard");
                      else setOtpError("Code incorrect. Vérifie et réessaie.");
                    }}>
                      <Check className="w-5 h-5" /> Vérifier
                    </Button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Paiement;
