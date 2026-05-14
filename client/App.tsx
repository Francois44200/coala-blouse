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
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
