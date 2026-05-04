import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Inscription from "./pages/Inscription.tsx";
import Connexion from "./pages/Connexion.tsx";
import Bienvenue from "./pages/Bienvenue.tsx";
import Paiement from "./pages/Paiement.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import PhaseAvant from "./pages/PhaseAvant.tsx";
import PhasePendant from "./pages/PhasePendant.tsx";
import PhaseApres from "./pages/PhaseApres.tsx";
import Direct from "./pages/Direct.tsx";
import Forum from "./pages/Forum.tsx";
import NotFound from "./pages/NotFound.tsx";
import Parent from "./pages/Parent.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/inscription" element={<Inscription />} />
          <Route path="/connexion" element={<Connexion />} />
          <Route path="/bienvenue" element={<Bienvenue />} />
          <Route path="/paiement" element={<Paiement />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/phase/avant" element={<PhaseAvant />} />
          <Route path="/phase/pendant" element={<PhasePendant />} />
          <Route path="/phase/apres" element={<PhaseApres />} />
          <Route path="/direct" element={<Direct />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/parent" element={<Parent />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
