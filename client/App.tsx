import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HelmetProvider } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import JAideUnProche from "./pages/JAideUnProche";
import LaBlouseCoala from "./pages/LaBlouseCoala";
import Faq from "./pages/Faq";
import PreuvesResultats from "./pages/PreuvesResultats";
import JEquipeUneEquipe from "./pages/JEquipeUneEquipe";
import PourQui from "./pages/PourQui";
import CommentCaMarche from "./pages/CommentCaMarche";
import Devis from "./pages/Devis";
import Contact from "./pages/Contact";
import APropos from "./pages/APropos";
import FactureAidesSubventions from "./pages/FactureAidesSubventions";
import QuestionsSurCoala from "./pages/QuestionsSurCoala";
import VuSurInstagram from "./pages/VuSurInstagram";
import MentionsLegales from "./pages/MentionsLegales";
import ExternalRedirect from "./components/ExternalRedirect";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/j-aide-un-proche" element={<JAideUnProche />} />
            <Route path="/la-blouse-coala" element={<LaBlouseCoala />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/preuves-resultats" element={<PreuvesResultats />} />
            <Route path="/j-equipe-une-equipe" element={<JEquipeUneEquipe />} />
            <Route path="/pour-qui" element={<PourQui />} />
            <Route path="/comment-ca-marche" element={<CommentCaMarche />} />
            <Route path="/devis" element={<Devis />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/a-propos" element={<APropos />} />
            <Route path="/facture-aides-subventions" element={<FactureAidesSubventions />} />
            <Route path="/questions-sur-coala" element={<QuestionsSurCoala />} />
            <Route path="/vu-sur-instagram" element={<VuSurInstagram />} />
            <Route path="/mentions-legales" element={<MentionsLegales />} />
            <Route path="/politique-confidentialite" element={<ExternalRedirect to="https://shop.connectlink.fr/policies/privacy-policy" />} />
            <Route path="/cgv" element={<ExternalRedirect to="https://shop.connectlink.fr/policies/terms-of-sale" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
