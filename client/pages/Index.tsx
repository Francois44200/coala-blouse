import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

/* ============================================================
   Icons
   ============================================================ */
const ArrowIcon = ({ className = "" }: { className?: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const PlayIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
);
const ShieldIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l8 3v6c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V6l8-3z" /><path d="M9 12.5l2 2 4-4" />
  </svg>
);
const WeightIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 7h14l-1.5 12.5a2 2 0 0 1-2 1.5h-7a2 2 0 0 1-2-1.5L5 7z" /><path d="M9 7V5a3 3 0 1 1 6 0v2" />
  </svg>
);
const LeafIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 4c0 8-5 14-13 14H4v-3C4 7 10 4 18 4h2zM4 21c4-9 11-13 16-15" />
  </svg>
);
const CartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 4h2l2.5 12.5a2 2 0 0 0 2 1.5h7.5a2 2 0 0 0 2-1.6L21 8H6" />
    <circle cx="9" cy="21" r="1.4" /><circle cx="18" cy="21" r="1.4" />
  </svg>
);
const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12.5l5 5L20 6" />
  </svg>
);
const QuoteIcon = () => (
  <svg width="32" height="24" viewBox="0 0 32 24" fill="currentColor" aria-hidden="true">
    <path d="M0 24V13C0 5.8 4.5 1 11 0v4C8 5 6 7.5 6 11h5v13H0zm17 0V13c0-7.2 4.5-12 11-13v4c-3 1-5 3.5-5 7h5v13H17z" />
  </svg>
);
const UserIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
  </svg>
);
const TeamIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="9" cy="8" r="3.2" /><circle cx="17" cy="9" r="2.6" />
    <path d="M3 20c1-3 3-4.5 6-4.5s5 1.5 6 4.5M15 20c.5-2 2-3 3.5-3s2.5 1 3 3" />
  </svg>
);

/* ============================================================
   Reveal on scroll
   ============================================================ */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".c-reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("c-reveal--in"); }),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ============================================================
   Hero Visual
   ============================================================ */
function HeroVisual() {
  return (
    <div style={{ position: "relative", aspectRatio: "5/6", width: "100%" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 22, overflow: "hidden", boxShadow: "0 24px 56px -28px rgba(15,39,71,0.32), 0 2px 6px rgba(15,39,71,0.06)" }}>
        {/* Background gradient */}
        <svg viewBox="0 0 400 480" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: "block", position: "absolute", inset: 0 }} aria-hidden="true">
          <defs>
            <linearGradient id="hv-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#173B66" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0F2747" stopOpacity="1" />
            </linearGradient>
            <radialGradient id="hv-halo" cx="50%" cy="35%" r="55%">
              <stop offset="0%" stopColor="#2D6BE0" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#0F2747" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="480" fill="url(#hv-bg)" />
          <rect width="400" height="480" fill="url(#hv-halo)" />
        </svg>

        {/* Blouse silhouette */}
        <svg style={{ position: "absolute", left: "50%", top: "50%", width: "58%", transform: "translate(-50%,-50%)", filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.35))" }} viewBox="0 0 320 420" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="hv-bl" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FBF7EE" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#E8DEC9" stopOpacity="0.92" />
            </linearGradient>
          </defs>
          <path d="M 80 70 Q 100 50 130 50 L 190 50 Q 220 50 240 70 L 270 110 Q 280 120 276 132 L 256 150 L 246 130 Q 244 124 240 130 L 240 360 Q 240 380 220 380 L 100 380 Q 80 380 80 360 L 80 130 Q 76 124 74 130 L 64 150 L 44 132 Q 40 120 50 110 Z" fill="url(#hv-bl)" stroke="rgba(15,39,71,0.18)" strokeWidth="1" />
          <path d="M 130 50 Q 160 80 190 50" fill="rgba(15,39,71,0.85)" />
          <line x1="160" y1="80" x2="160" y2="370" stroke="rgba(15,39,71,0.18)" strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="92" y="160" width="56" height="92" rx="6" fill="none" stroke="#C97A52" strokeWidth="1.4" strokeDasharray="4 3" />
          <rect x="172" y="160" width="56" height="92" rx="6" fill="none" stroke="#C97A52" strokeWidth="1.4" strokeDasharray="4 3" />
          <path d="M 105 105 L 145 105" stroke="#C97A52" strokeWidth="3" strokeLinecap="round" />
          <path d="M 175 105 L 215 105" stroke="#C97A52" strokeWidth="3" strokeLinecap="round" />
          <text x="160" y="130" textAnchor="middle" fontFamily="Geist, sans-serif" fontSize="11" fontWeight="600" fill="rgba(15,39,71,0.55)" letterSpacing="0.1em">COALA</text>
        </svg>

        {/* Floating card — top left */}
        <div style={{ position: "absolute", top: "5%", left: "4%", background: "rgba(251,247,238,0.96)", backdropFilter: "blur(8px)", border: "1px solid rgba(15,39,71,0.08)", borderRadius: 14, padding: "14px 16px", boxShadow: "0 12px 32px -16px rgba(0,0,0,0.4)", minWidth: 200 }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: "#C97A52", letterSpacing: "0.12em", textTransform: "uppercase" }}>Zone de prise</div>
          <div style={{ marginTop: 6, fontSize: 14, fontWeight: 500, color: "#0D1F36" }}>Renforcée &amp; ergonomique</div>
          <div style={{ marginTop: 4, fontSize: 12, color: "#6B7891" }}>x4 par blouse · normes EN ISO 13688</div>
        </div>

        {/* Floating card — bottom right */}
        <div style={{ position: "absolute", bottom: "6%", right: "4%", background: "rgba(251,247,238,0.96)", backdropFilter: "blur(8px)", border: "1px solid rgba(15,39,71,0.08)", borderRadius: 14, padding: "14px 16px", boxShadow: "0 12px 32px -16px rgba(0,0,0,0.4)", minWidth: 240 }}>
          <div style={{ fontFamily: "var(--font-sans)", fontSize: 44, fontWeight: 500, letterSpacing: "-0.03em", color: "#0D1F36", lineHeight: 1 }}>
            −42<span style={{ fontSize: 22, color: "#C97A52" }}>%</span>
          </div>
          <div style={{ marginTop: 8, fontSize: 12.5, color: "#2A3B53", lineHeight: 1.35 }}>d'effort lombaire mesuré<br />lors d'un transfert lit/fauteuil</div>
          <div style={{ marginTop: 8, fontSize: 11, color: "#6B7891", fontStyle: "italic" }}>Étude pilote terrain · n=18 aidants</div>
        </div>

        {/* Floating card — bottom left */}
        <div style={{ position: "absolute", bottom: "6%", left: "4%", background: "rgba(251,247,238,0.96)", backdropFilter: "blur(8px)", border: "1px solid rgba(15,39,71,0.08)", borderRadius: 14, padding: "8px 14px", boxShadow: "0 12px 32px -16px rgba(0,0,0,0.4)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#2A3B53" }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: "#2F7A52", boxShadow: "0 0 0 3px rgba(47,122,82,0.18)", display: "inline-block", flexShrink: 0 }} />
            Lavable machine 40°&nbsp;
          </div>
        </div>

        {/* Reference */}
        <div style={{ position: "absolute", top: 20, right: 22, fontSize: 11, letterSpacing: "0.14em", color: "rgba(251,247,238,0.55)", textTransform: "uppercase" }}>
          COALA · ref. CL-B137
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Solution Visual — annotated technical diagram
   ============================================================ */
function SolutionVisual() {
  return (
    <div style={{ width: "100%" }}>
      <div style={{ position: "relative", background: "var(--bg-elev)", border: "1px solid var(--hair)", borderRadius: 20, padding: 32, aspectRatio: "4/5", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(to right, rgba(13,31,54,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,31,54,0.04) 1px, transparent 1px)", backgroundSize: "32px 32px", maskImage: "radial-gradient(70% 70% at 50% 50%, #000 60%, transparent 100%)", WebkitMaskImage: "radial-gradient(70% 70% at 50% 50%, #000 60%, transparent 100%)" }} />
        <span style={{ position: "absolute", top: 16, left: 20, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)" }}>01</span>
        <span style={{ position: "absolute", top: 16, right: 20, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)" }}>FR · CL-B137</span>
        <span style={{ position: "absolute", bottom: 16, left: 20, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)" }}>échelle 1:8</span>
        <span style={{ position: "absolute", bottom: 16, right: 20, fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 14, color: "var(--ink-2)" }}>vue technique</span>

        <svg viewBox="0 0 400 480" style={{ position: "relative", zIndex: 1, width: "100%", height: "100%", display: "block" }} fill="none" aria-hidden="true">
          <path d="M 100 90 Q 120 70 150 70 L 250 70 Q 280 70 300 90 L 330 130 Q 340 140 336 152 L 316 170 L 306 150 Q 304 144 300 150 L 300 420 Q 300 440 280 440 L 120 440 Q 100 440 100 420 L 100 150 Q 96 144 94 150 L 84 170 L 64 152 Q 60 140 70 130 Z" stroke="#0D1F36" strokeWidth="1.2" />
          <path d="M 150 70 Q 200 110 250 70" stroke="#0D1F36" strokeWidth="1.2" fill="rgba(13,31,54,0.06)" />
          <line x1="200" y1="120" x2="200" y2="430" stroke="#0D1F36" strokeWidth="1" strokeDasharray="3 4" />
          <rect x="115" y="175" width="65" height="105" rx="8" stroke="#C97A52" strokeWidth="1.4" fill="rgba(201,122,82,0.06)" />
          <rect x="220" y="175" width="65" height="105" rx="8" stroke="#C97A52" strokeWidth="1.4" fill="rgba(201,122,82,0.06)" />
          <rect x="130" y="125" width="50" height="14" rx="4" stroke="#C97A52" strokeWidth="1.4" fill="rgba(201,122,82,0.12)" />
          <rect x="220" y="125" width="50" height="14" rx="4" stroke="#C97A52" strokeWidth="1.4" fill="rgba(201,122,82,0.12)" />
          <rect x="110" y="320" width="50" height="14" rx="4" stroke="#C97A52" strokeWidth="1.4" fill="rgba(201,122,82,0.12)" />
          <rect x="240" y="320" width="50" height="14" rx="4" stroke="#C97A52" strokeWidth="1.4" fill="rgba(201,122,82,0.12)" />
          <line x1="155" y1="132" x2="50" y2="100" stroke="#2A3B53" strokeWidth="0.8" />
          <line x1="285" y1="225" x2="365" y2="225" stroke="#2A3B53" strokeWidth="0.8" />
          <line x1="135" y1="327" x2="50" y2="380" stroke="#2A3B53" strokeWidth="0.8" />
          <text x="50" y="92" fontFamily="Geist, sans-serif" fontSize="11" fill="#2A3B53">[01] poignée épaule</text>
          <text x="365" y="222" textAnchor="end" fontFamily="Geist, sans-serif" fontSize="11" fill="#2A3B53">[02] zone de prise</text>
          <text x="50" y="394" fontFamily="Geist, sans-serif" fontSize="11" fill="#2A3B53">[03] sangle de hanche</text>
          <text x="200" y="98" textAnchor="middle" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="14" fill="#0D1F36">coala</text>
        </svg>
      </div>
    </div>
  );
}

/* ============================================================
   Step Illustrations
   ============================================================ */
function StepIllu({ n }: { n: number }) {
  if (n === 0) return (
    <svg viewBox="0 0 240 180" width="100%" height="100%" aria-hidden="true">
      <rect width="240" height="180" fill="#0F2747" />
      <path d="M 90 50 Q 110 35 130 35 L 150 35 Q 170 35 180 50 L 188 70 L 178 76 L 174 64 L 172 150 L 96 150 L 96 64 L 92 76 L 80 70 Z" fill="#F2E9DC" opacity="0.92" />
      <rect x="104" y="92" width="28" height="40" rx="3" stroke="#C97A52" strokeWidth="1.2" fill="none" strokeDasharray="3 2" />
      <rect x="138" y="92" width="28" height="40" rx="3" stroke="#C97A52" strokeWidth="1.2" fill="none" strokeDasharray="3 2" />
      <text x="120" y="170" textAnchor="middle" fill="rgba(242,233,220,0.5)" fontSize="10" letterSpacing="2">01 / ENFILER</text>
    </svg>
  );
  if (n === 1) return (
    <svg viewBox="0 0 240 180" width="100%" height="100%" aria-hidden="true">
      <rect width="240" height="180" fill="#0F2747" />
      <circle cx="92" cy="50" r="10" fill="#F2E9DC" />
      <path d="M 78 75 L 78 130 M 78 130 L 70 165 M 78 130 L 86 165 M 78 90 L 110 100 M 78 95 L 60 110" stroke="#F2E9DC" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="150" cy="55" r="10" fill="#F4DDCD" />
      <path d="M 142 75 L 142 135 M 142 135 L 134 165 M 142 135 L 150 165 M 142 90 L 110 100" stroke="#F4DDCD" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="110" cy="100" r="8" fill="none" stroke="#C97A52" strokeWidth="1.4" strokeDasharray="2 2" />
      <text x="120" y="170" textAnchor="middle" fill="rgba(242,233,220,0.5)" fontSize="10" letterSpacing="2">02 / ACCOMPAGNER</text>
    </svg>
  );
  return (
    <svg viewBox="0 0 240 180" width="100%" height="100%" aria-hidden="true">
      <rect width="240" height="180" fill="#0F2747" />
      <rect x="20" y="100" width="60" height="30" rx="4" fill="#1A3A66" stroke="#F2E9DC" strokeWidth="1" opacity="0.6" />
      <rect x="160" y="80" width="60" height="50" rx="4" fill="#1A3A66" stroke="#F2E9DC" strokeWidth="1" opacity="0.6" />
      <path d="M 90 115 Q 120 80 150 105" stroke="#C97A52" strokeWidth="1.6" strokeDasharray="4 3" fill="none" />
      <path d="M 144 100 L 152 106 L 144 112" stroke="#C97A52" strokeWidth="1.6" fill="none" />
      <circle cx="120" cy="86" r="6" fill="#F2E9DC" />
      <text x="120" y="170" textAnchor="middle" fill="rgba(242,233,220,0.5)" fontSize="10" letterSpacing="2">03 / TRANSFÉRER</text>
    </svg>
  );
}

/* ============================================================
   Page Sections
   ============================================================ */
function Hero() {
  return (
    <section style={{ padding: "48px 0 96px", position: "relative", isolation: "isolate" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: "-120px -10% auto -10%", height: 540, background: "radial-gradient(60% 70% at 78% 20%, rgba(220,234,255,0.7) 0%, transparent 60%), radial-gradient(50% 60% at 10% 40%, rgba(244,221,205,0.6) 0%, transparent 60%)", zIndex: -1, pointerEvents: "none" }} />
      <div className="c-container">
        <div className="c-reveal home-hero-grid">
          {/* Text */}
          <div>
            <div className="c-tag">
              <span className="c-dot" />
              Aide textile au transfert · COALA par Connect Link
            </div>
            <h1 className="c-h-display" style={{ marginTop: 28 }}>
              La blouse qui <em>protège</em>{" "}<br />
              celles et ceux<br />
              qui aident.
            </h1>
            <p className="c-lede" style={{ marginTop: 28 }}>
              COALA accompagne les gestes de transfert du quotidien — pour soulager les aidants,
              sécuriser les personnes accompagnées, et retrouver de la fluidité dans les soins.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 40, alignItems: "center" }}>
              <Link to="/j-aide-un-proche" className="c-btn c-btn--primary c-btn--lg">
                <UserIcon /> J'aide un proche
              </Link>
              <Link to="/j-equipe-une-equipe" className="c-btn c-btn--secondary c-btn--lg">
                <TeamIcon /> J'équipe une équipe
              </Link>
              <Link to="/comment-ca-marche" className="c-btn c-btn--ghost">
                <PlayIcon /> Voir comment ça marche <ArrowIcon className="c-arr" />
              </Link>
            </div>

            <div style={{ marginTop: 36, fontSize: 13.5, color: "var(--muted)", display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
              <span>Conçu en France</span>
              <span style={{ opacity: 0.5 }}>·</span>
              <span>Lavable &amp; réutilisable</span>
              <span style={{ opacity: 0.5 }}>·</span>
              <span>Utilisé en ADMR, EHPAD &amp; à domicile</span>
            </div>
          </div>

          {/* Visual */}
          <div className="c-reveal" style={{ transitionDelay: "120ms" }}>
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

function LogosBar() {
  const partners = ["Eurasanté", "VYV³", "ADMR", "AG2R La Mondiale", "BPI France", "Métropole Européenne de Lille", "Groupe AHNAC", "Euramaterials", "Eurasilver"];
  const awards = ["French Tech", "Silver Surfer", "Silver Eco Festival", "Innovation & Prévention", "Salon SAP", "Lambin-Ravau"];
  return (
    <section aria-label="Partenaires et distinctions" style={{ padding: "24px 0 56px" }}>
      <div className="c-container c-reveal">
        <div style={{ borderTop: "1px solid var(--hair)", borderBottom: "1px solid var(--hair)", padding: "28px 0" }}>
          <p style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", textAlign: "center", marginBottom: 16 }}>Déployé avec &amp; soutenu par</p>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0", alignItems: "center" }} role="list">
            {partners.map((name) => (
              <li key={name} style={{ padding: "8px 20px", color: "var(--ink-2)", fontSize: 14, fontWeight: 500, borderRight: "1px solid var(--hair)" }}>{name}</li>
            ))}
          </ul>
          <p style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", textAlign: "center", marginBottom: 16 }}>Primé &amp; reconnu</p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0", alignItems: "center" }} role="list">
            {awards.map((name) => (
              <li key={name} style={{ padding: "8px 20px", borderRight: "1px solid var(--hair)", color: "var(--ink-2)", fontSize: 14 }}>
                <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 16 }}>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  const cards = [
    { stat: "20%", label: "des aidants déclarent une douleur du dos chronique liée aux transferts.", source: "Source DREES, 2022" },
    { stat: "7 min", label: "la durée moyenne d'un transfert lit→fauteuil quand on n'a pas d'aide adaptée.", source: "Observation terrain" },
    { stat: "×3", label: "le risque de chute lors d'un transfert mal sécurisé en chambre.", source: "HAS, prévention chutes" },
  ];
  return (
    <section className="c-section-pad" id="probleme">
      <div className="c-container">
        <div className="c-reveal" style={{ maxWidth: 780 }}>
          <p className="c-eyebrow"><span className="c-dot" />Le constat</p>
          <h2 className="c-h1" style={{ marginTop: 14 }}>
            Les transferts du quotidien <em>pèsent</em><br />
            sur celles et ceux qui aident.
          </h2>
          <p className="c-lede" style={{ marginTop: 20 }}>
            Lever, déplacer, redresser, accompagner. Chaque jour, des millions de gestes
            répétés — souvent improvisés, parfois douloureux, toujours sous tension.
            COALA s'est conçue à partir de ce terrain-là.
          </p>
        </div>

        <div className="home-problem-grid" style={{ marginTop: 64, borderTop: "1px solid var(--hair)", borderBottom: "1px solid var(--hair)" }}>
          {cards.map((c, i) => (
            <div key={i} className="c-reveal" style={{ padding: "40px 32px 36px", borderRight: i < cards.length - 1 ? "1px solid var(--hair)" : "none", transitionDelay: `${i * 80}ms` }}>
              <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(64px,7vw,88px)", lineHeight: 1, color: "var(--ink)", letterSpacing: "-0.02em" }}>{c.stat}</div>
              <p style={{ marginTop: 20, fontSize: 17, lineHeight: 1.45, color: "var(--ink-2)", maxWidth: "32ch" }}>{c.label}</p>
              <p style={{ marginTop: 16, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>{c.source}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const LinkIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);
const ZapIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
const LayersIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

function Solution() {
  const benefits = [
    { icon: <ShieldIcon />, title: "Sécurise le geste", body: "Quatre zones de prise renforcées, points d'appui répartis, anti-glissement intégré." },
    { icon: <WeightIcon />, title: "Soulage l'aidant", body: "Posture corrigée, effort réparti sur le corps — moins de tensions lombaires mesuré." },
    { icon: <LeafIcon />, title: "Respecte la personne", body: "Tissu certifié, port digne, participation active de la personne accompagnée favorisée." },
    { icon: <LinkIcon />, title: "Complémentaire au matériel", body: "Ne remplace pas le lève-personne. S'utilise en complément pour les transferts avec participation partielle." },
    { icon: <ZapIcon />, title: "Efficace dès la première utilisation", body: "Enfilage en moins d'une minute. Aucun temps d'installation, aucun bras de levier, aucun accessoire." },
    { icon: <LayersIcon />, title: "Adaptable à tous les contextes", body: "Domicile, EHPAD, hôpital, service SAP. Lit, fauteuil, debout, salle de bain — un seul outil." },
  ];
  return (
    <section className="c-section-pad-lg" id="produit" style={{ background: "var(--bg-elev)" }}>
      <div className="c-container">
        <div className="home-solution-grid">
          <div className="c-reveal">
            <p className="c-eyebrow"><span className="c-dot" />La solution</p>
            <h2 className="c-h1" style={{ marginTop: 14 }}>
              Une blouse pensée<br />pour <em>accompagner</em><br />le geste.
            </h2>
            <p className="c-lede" style={{ marginTop: 24 }}>
              COALA est portée par la personne accompagnée. Les zones de prise renforcées permettent à l'aidant de saisir, soutenir et guider le mouvement — sans forcer, sans matériel lourd, sans installation.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "36px 0 0", display: "flex", flexDirection: "column", gap: 22 }} role="list">
              {benefits.map((b, i) => (
                <li key={i} style={{ display: "grid", gridTemplateColumns: "40px 1fr", gap: 18, alignItems: "start" }}>
                  <span style={{ color: "var(--navy)", marginTop: 2 }}>{b.icon}</span>
                  <div>
                    <strong style={{ display: "block", fontSize: 17, fontWeight: 500, color: "var(--ink)", marginBottom: 4 }}>{b.title}</strong>
                    <span style={{ color: "var(--ink-2)", fontSize: 15, lineHeight: 1.5 }}>{b.body}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 36, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="https://shop.connectlink.fr" target="_blank" rel="noopener noreferrer" className="c-btn c-btn--primary">
                <CartIcon /> Commander la blouse
              </a>
              <Link to="/la-blouse-coala" className="c-btn c-btn--ghost">
                Voir la fiche détaillée <ArrowIcon className="c-arr" />
              </Link>
            </div>
          </div>
          <div className="c-reveal" style={{ transitionDelay: "140ms" }}>
            <SolutionVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", title: "Enfiler", body: "La personne accompagnée porte COALA comme une blouse classique. Mise en place rapide, par devant ou par le bas selon la situation.", meta: "< 1 min" },
    { n: "02", title: "Accompagner", body: "L'aidant identifie les zones de prise — épaules, taille, hanches. Position basse, dos droit, prise stable, sans tirer sur les vêtements.", meta: "posture sécurisée" },
    { n: "03", title: "Transférer", body: "Le mouvement est guidé. La personne peut participer activement, l'aidant accompagne sans forcer. Lit, fauteuil, debout, sortie de salle de bain.", meta: "geste fluide" },
  ];
  return (
    <section className="c-section-pad-lg" id="fonctionnement">
      <div className="c-container">
        <div className="c-reveal" style={{ maxWidth: 720 }}>
          <p className="c-eyebrow"><span className="c-dot" />Comment ça marche</p>
          <h2 className="c-h1" style={{ marginTop: 14 }}><em>Enfiler.</em> Accompagner. Transférer.</h2>
          <p className="c-lede" style={{ marginTop: 20, maxWidth: "52ch" }}>
            Trois gestes. Pensés pour être appris en quelques minutes, par n'importe quel aidant — familial ou professionnel.
          </p>
        </div>

        <ol style={{ listStyle: "none", padding: 0, margin: "64px 0 0", display: "flex", flexDirection: "column" }}>
          {steps.map((s, i) => (
            <li key={s.n} className="c-reveal home-step-grid" style={{ padding: "40px 0", borderTop: "1px solid var(--hair)", alignItems: "center", transitionDelay: `${i * 100}ms` }}>
              <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(44px,5vw,64px)", color: "var(--ink)", letterSpacing: "-0.02em", lineHeight: 1 }}>{s.n}</div>
              <div>
                <h3 className="c-h3">{s.title}</h3>
                <p style={{ marginTop: 10, color: "var(--ink-2)", fontSize: 16.5, lineHeight: 1.5, maxWidth: "52ch" }}>{s.body}</p>
                <span style={{ marginTop: 18, display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12.5, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)" }}>
                  <span style={{ width: 6, height: 6, borderRadius: 999, background: "var(--accent)", flexShrink: 0, display: "inline-block" }} />
                  {s.meta}
                </span>
              </div>
              <div className="home-step-illu" style={{ aspectRatio: "4/3", borderRadius: 14, background: "linear-gradient(180deg,var(--navy) 0%,#0A1B2F 100%)", overflow: "hidden" }}>
                <StepIllu n={i} />
              </div>
            </li>
          ))}
        </ol>
        <div style={{ borderBottom: "1px solid var(--hair)" }} />

        <div className="c-reveal" style={{ marginTop: 56, padding: "22px 28px", background: "var(--ink)", color: "var(--bg)", borderRadius: 999, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 22 }}>Voir la démonstration vidéo (2 min)</span>
          <Link to="/comment-ca-marche" aria-label="Voir la vidéo de démonstration" style={{ width: 44, height: 44, borderRadius: 999, background: "var(--accent)", color: "white", display: "inline-flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
            <PlayIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Parcours() {
  const aidantsBullets = ["Conseil avant achat par téléphone ou email", "Livraison à domicile, retours sous 30 jours", "Facture acquittée pour les démarches d'aide", "Tutoriels vidéo & service client humain"];
  const prosBullets = ["Démonstration sur site possible", "Tarifs structure & commandes groupées", "Tailles et matériaux adaptés à votre terrain", "Accompagnement formation et retours d'usage"];

  return (
    <section className="c-section-pad-lg" id="parcours">
      <div className="c-container">
        <div className="c-reveal" style={{ maxWidth: 720 }}>
          <p className="c-eyebrow"><span className="c-dot" />Pour qui</p>
          <h2 className="c-h1" style={{ marginTop: 14 }}>
            Une solution pour les aidants<br />comme pour les <em>professionnels</em>.
          </h2>
        </div>

        <div className="home-parcours-grid" style={{ marginTop: 64 }}>
          {/* Aidants card — light */}
          <article id="aidants" className="c-reveal" style={{ padding: 40, borderRadius: 22, background: "linear-gradient(180deg,#FBF7EE 0%,#F5F0E6 100%)", border: "1px solid var(--hair)", display: "flex", flexDirection: "column", minHeight: 560 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <span style={{ fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)" }}>01 — Aidants familiaux</span>
              <ArrowIcon />
            </div>
            <h3 className="c-h2" style={{ marginBottom: 16 }}>J'aide un proche</h3>
            <p style={{ color: "var(--ink-2)", fontSize: 16, lineHeight: 1.5, maxWidth: "42ch" }}>
              Pour celles et ceux qui accompagnent au quotidien. Comprendre, choisir, commander COALA — avec facture acquittée fournie pour vos démarches.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "28px 0 0", display: "flex", flexDirection: "column", gap: 12 }} role="list">
              {aidantsBullets.map((b, i) => (
                <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 14.5, color: "var(--ink-2)" }}>
                  <span style={{ color: "var(--accent)", flexShrink: 0, marginTop: 2 }}><CheckIcon /></span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: "auto", paddingTop: 28, borderTop: "1px solid var(--hair)", display: "flex", alignItems: "baseline", gap: 16 }}>
              <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 42, letterSpacing: "-0.02em", lineHeight: 1, color: "var(--ink)", whiteSpace: "nowrap" }}>12 800+</span>
              <span style={{ fontSize: 13, color: "var(--muted)" }}>aidants équipés à domicile</span>
            </div>
            <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link to="/j-aide-un-proche" className="c-btn c-btn--primary">
                Découvrir le parcours aidant <ArrowIcon />
              </Link>
              <a href="https://shop.connectlink.fr" target="_blank" rel="noopener noreferrer" className="c-btn c-btn--ghost">
                Commander <ArrowIcon className="c-arr" />
              </a>
            </div>
          </article>

          {/* Pros card — dark */}
          <article id="pros" className="c-reveal" style={{ padding: 40, borderRadius: 22, background: "linear-gradient(180deg,#0F2747 0%,#0A1B2F 100%)", display: "flex", flexDirection: "column", minHeight: 560, transitionDelay: "80ms" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <span style={{ fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(245,240,230,0.6)" }}>02 — Professionnels</span>
              <span style={{ color: "#F5F0E6" }}><ArrowIcon /></span>
            </div>
            <h3 className="c-h2" style={{ marginBottom: 16, color: "#F5F0E6" }}>J'équipe une équipe</h3>
            <p style={{ color: "rgba(245,240,230,0.85)", fontSize: 16, lineHeight: 1.5, maxWidth: "42ch" }}>
              ADMR, EHPAD, hôpitaux, services à domicile. Devis, démonstration sur site, déploiement accompagné — pour réduire la pénibilité et prévenir les TMS.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "28px 0 0", display: "flex", flexDirection: "column", gap: 12 }} role="list">
              {prosBullets.map((b, i) => (
                <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 14.5, color: "rgba(245,240,230,0.9)" }}>
                  <span style={{ color: "var(--accent)", flexShrink: 0, marginTop: 2 }}><CheckIcon /></span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: "auto", paddingTop: 28, borderTop: "1px solid rgba(245,240,230,0.18)", display: "flex", alignItems: "baseline", gap: 16 }}>
              <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 42, letterSpacing: "-0.02em", lineHeight: 1, color: "#F5F0E6", whiteSpace: "nowrap" }}>38</span>
              <span style={{ fontSize: 13, color: "rgba(245,240,230,0.65)" }}>structures partenaires déployées</span>
            </div>
            <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link to="/j-equipe-une-equipe" className="c-btn c-btn--accent">
                Demander un devis <ArrowIcon />
              </Link>
              <Link to="/j-equipe-une-equipe" className="c-btn c-btn--ghost" style={{ color: "#F5F0E6" }}>
                Organiser une démo <ArrowIcon className="c-arr" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Preuves() {
  const stats = [
    { val: "−42", unit: "%", label: "de tension lombaire mesurée\nchez les auxiliaires de vie", src: "Étude pilote n=18 · CHU Lille" },
    { val: "×1,6", unit: "", label: "de participation active\nde la personne accompagnée", src: "Observation terrain · 6 services" },
    { val: "98", unit: "%", label: "recommanderaient COALA\nà un collègue ou un proche", src: "Enquête NPS · 312 répondants" },
  ];
  return (
    <section className="c-section-pad-lg" id="preuves">
      <div className="c-container">
        <div className="c-reveal" style={{ maxWidth: 720 }}>
          <p className="c-eyebrow"><span className="c-dot" />Preuves &amp; résultats</p>
          <h2 className="c-h1" style={{ marginTop: 14 }}>
            Conçue avec le terrain.<br /><em>Éprouvée</em> par celles qui l'utilisent.
          </h2>
        </div>

        <div className="home-preuves-grid" style={{ marginTop: 64 }}>
          {/* Quote */}
          <article className="c-reveal" style={{ background: "var(--surface)", border: "1px solid var(--hair)", borderRadius: 22, padding: 48, display: "flex", flexDirection: "column" }}>
            <span style={{ color: "var(--accent)", opacity: 0.5, marginBottom: 24, display: "block" }}><QuoteIcon /></span>
            <blockquote style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(22px,2vw,30px)", lineHeight: 1.25, color: "var(--ink)", margin: 0, letterSpacing: "-0.005em" }}>
              On l'utilise pour les levers du matin et les passages lit-fauteuil.
              En une semaine, mes auxiliaires n'ont plus voulu s'en passer — et
              les résidentes participent davantage au mouvement.
            </blockquote>
            <footer style={{ marginTop: "auto", paddingTop: 36, display: "flex", alignItems: "center", gap: 16 }}>
              <div aria-hidden="true" style={{ width: 48, height: 48, borderRadius: 999, background: "var(--navy)", color: "#F5F0E6", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 500, fontSize: 14, letterSpacing: "0.04em", flexShrink: 0 }}>MC</div>
              <div>
                <div style={{ fontWeight: 500, color: "var(--ink)", fontSize: 15 }}>Marie Chevallier</div>
                <div style={{ color: "var(--muted)", fontSize: 13, marginTop: 2 }}>Directrice EHPAD Les Tilleuls · Lille</div>
              </div>
            </footer>
          </article>

          {/* Stats */}
          <div className="c-reveal" style={{ display: "grid", gridTemplateRows: "repeat(3,1fr)", gap: 1, background: "var(--hair)", border: "1px solid var(--hair)", borderRadius: 22, overflow: "hidden", transitionDelay: "120ms" }}>
            {stats.map((s, i) => (
              <div key={i} style={{ background: "var(--surface)", padding: "28px 32px", display: "grid", gridTemplateColumns: "140px 1fr", gap: 24, alignItems: "center" }}>
                <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(40px,3.5vw,60px)", letterSpacing: "-0.02em", lineHeight: 1, color: "var(--ink)" }}>
                  {s.val}{s.unit && <span style={{ fontSize: "0.5em", color: "var(--accent)", marginLeft: 2 }}>{s.unit}</span>}
                </div>
                <div>
                  <div style={{ fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.4, whiteSpace: "pre-line" }}>{s.label}</div>
                  <div style={{ marginTop: 8, fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)" }}>{s.src}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Press */}
        <div className="c-reveal" style={{ marginTop: 80, paddingTop: 32, borderTop: "1px solid var(--hair)", display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", flexShrink: 0 }}>Vu dans la presse</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 32, fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 22, color: "var(--ink-2)" }}>
            {["Le Monde", "Les Échos", "France Inter", "Hospimedia", "Silver Eco", "La Voix du Nord"].map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeFAQ() {
  const items = [
    { q: "COALA remplace-t-elle un lève-personne ?", a: "Non. COALA est une aide textile pour les transferts manuels accompagnés, dans des situations où la personne peut au moins participer partiellement au mouvement. Dans les situations qui exigent une aide mécanique — personne très dépendante, transfert sans participation possible — un lève-personne reste indispensable. COALA vient compléter l'équipement, pas le remplacer." },
    { q: "Comment choisir la bonne taille ?", a: "Trois tailles : S/M, L, XL/XXL. Le choix se fait sur le tour de poitrine et la taille de la personne accompagnée. Un guide de tailles précis est disponible sur la page produit. En cas de doute, notre équipe vous conseille avant achat — par téléphone ou email, sans engagement." },
    { q: "La blouse est-elle lavable ?", a: "Oui. COALA se lave en machine jusqu'à 90°C et supporte plus de 200 cycles de lavage industriel. Tissu certifié EN ISO 13688, séchage classique, repassage à basse température recommandé pour préserver les zones de prise." },
    { q: "Peut-on obtenir une facture pour une demande d'aide ou de subvention ?", a: "Oui. Après votre achat, une facture acquittée vous est fournie. Elle peut être utilisée dans vos démarches (APA, PCH, fonds de soutien aux aidants, mutuelles, comités d'entreprise). Notre équipe peut vous orienter, sans jamais promettre automatiquement une prise en charge." },
    { q: "Peut-on organiser une démonstration pour notre structure ?", a: "Oui, sur site ou en visio selon votre localisation. Un référent COALA se déplace pour présenter le produit, faire essayer plusieurs tailles et répondre aux questions de vos équipes. La démonstration est gratuite et sans engagement." },
    { q: "Dans quels cas COALA n'est pas la bonne solution ?", a: "COALA n'est pas adaptée pour les transferts sans aucune participation de la personne, pour les patients en post-opératoire récent avec restrictions médicales, ou en cas d'escarres ou de lésions cutanées sur les zones de prise." },
  ];
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="c-section-pad-lg" id="faq" style={{ background: "var(--bg-elev)" }}>
      <div className="c-container">
        <div className="home-faq-grid">
          <aside className="c-reveal" style={{ position: "sticky", top: 100 }}>
            <p className="c-eyebrow"><span className="c-dot" />FAQ</p>
            <h2 className="c-h1" style={{ marginTop: 14 }}>
              Vos questions,<br /><em>nos réponses</em>.
            </h2>
            <p className="c-lede" style={{ marginTop: 20 }}>
              On répond directement, sans surpromesse — y compris aux questions qu'on nous pose après le buzz.
            </p>
            <Link to="/faq" className="c-btn c-btn--ghost" style={{ marginTop: 24 }}>
              Voir toutes les questions <ArrowIcon className="c-arr" />
            </Link>
          </aside>

          <div className="c-reveal" style={{ borderTop: "1px solid var(--hair)", transitionDelay: "120ms" }}>
            {items.map((it, i) => (
              <details
                key={i}
                open={openIdx === i}
                onToggle={(e) => { if ((e.target as HTMLDetailsElement).open) setOpenIdx(i); }}
                style={{ borderBottom: "1px solid var(--hair)" }}
              >
                <summary style={{ padding: "24px 0", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, listStyle: "none", cursor: "pointer", userSelect: "none" }}>
                  <span style={{ fontSize: 18, fontWeight: 500, color: "var(--ink)", letterSpacing: "-0.01em" }}>{it.q}</span>
                  <span style={{ width: 28, height: 28, border: "1px solid var(--hair)", borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, background: openIdx === i ? "var(--ink)" : "transparent", color: openIdx === i ? "#F5F0E6" : "var(--ink)", fontSize: 18, lineHeight: 1, transition: "background .2s, color .2s", fontWeight: 300 }}>
                    {openIdx === i ? "−" : "+"}
                  </span>
                </summary>
                <div style={{ paddingBottom: 28, fontSize: 16, color: "var(--ink-2)", lineHeight: 1.6, maxWidth: "64ch" }}>{it.a}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTAFinal() {
  return (
    <section className="c-section-pad-lg" id="commander">
      <div className="c-container">
        <div className="c-reveal" style={{ position: "relative", borderRadius: 26, overflow: "hidden", padding: "96px 80px", isolation: "isolate" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: -1, background: "radial-gradient(70% 90% at 80% 20%, rgba(45,107,224,0.4) 0%, transparent 60%), radial-gradient(70% 90% at 10% 90%, rgba(201,122,82,0.25) 0%, transparent 60%), linear-gradient(135deg,#0F2747 0%,#0A1B2F 100%)" }} />
          <div style={{ maxWidth: 760 }}>
            <p className="c-eyebrow" style={{ color: "rgba(245,240,230,0.7)" }}><span className="c-dot" />Prêt·e ?</p>
            <h2 className="c-h-display" style={{ color: "#F5F0E6", marginTop: 24, maxWidth: "18ch" }}>
              Et si on <em>essayait</em><br />COALA chez vous ?
            </h2>
            <p className="c-lede" style={{ marginTop: 24, color: "rgba(245,240,230,0.78)", maxWidth: "48ch" }}>
              Un proche à aider, une équipe à équiper, ou simplement une question avant de vous décider. On répond en moins de 24 h.
            </p>
            <div style={{ marginTop: 40, display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
              <a href="https://shop.connectlink.fr" target="_blank" rel="noopener noreferrer" className="c-btn c-btn--accent c-btn--lg">
                <CartIcon /> Commander la blouse
              </a>
              <Link to="/devis" className="c-btn c-btn--lg" style={{ background: "rgba(255,255,255,0.08)", color: "#F5F0E6", border: "1px solid rgba(255,255,255,0.18)" }}>
                Demander un devis <ArrowIcon />
              </Link>
              <Link to="/contact" className="c-btn c-btn--ghost" style={{ color: "rgba(245,240,230,0.85)" }}>
                Être conseillé·e avant achat <ArrowIcon className="c-arr" />
              </Link>
            </div>
            <div className="home-trust-grid" style={{ marginTop: 64, paddingTop: 32, borderTop: "1px solid rgba(245,240,230,0.18)" }}>
              {[
                { strong: "24 h", sub: "délai de réponse moyen" },
                { strong: "30 j", sub: "satisfait ou remboursé" },
                { strong: "Facture", sub: "acquittée systématique" },
                { strong: "Made in France", sub: "Roubaix · Hauts-de-France" },
              ].map((t, i) => (
                <div key={i}>
                  <strong style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 32, fontWeight: 400, color: "#F5F0E6", display: "block", letterSpacing: "-0.01em" }}>{t.strong}</strong>
                  <span style={{ marginTop: 6, display: "block", fontSize: 13, color: "rgba(245,240,230,0.65)" }}>{t.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   JSON-LD
   ============================================================ */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Connect Link",
  alternateName: "COALA",
  url: "https://blousecoala.fr",
  logo: "https://blousecoala.fr/favicon.png",
  email: "contact@connectlink.fr",
  address: {
    "@type": "PostalAddress",
    streetAddress: "70 rue du Docteur Yersin",
    addressLocality: "Loos",
    postalCode: "59120",
    addressCountry: "FR",
  },
  sameAs: [
    "https://www.linkedin.com/company/connect-link-blouse-coala",
    "https://www.youtube.com/@ConnectLink-COALA",
    "https://www.instagram.com/coala_connectlink/",
  ],
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", availableLanguage: "French", email: "contact@connectlink.fr" },
};

/* ============================================================
   Home page
   ============================================================ */
export default function Index() {
  useReveal();

  return (
    <div className="coala-page">
      <Helmet>
        <title>COALA — Blouse de transfert pour aidants et soignants</title>
        <meta name="description" content="COALA accompagne les transferts du quotidien — soulage les aidants, sécurise la personne accompagnée. Conçue et fabriquée en France par Connect Link." />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="COALA — Blouse de transfert pour aidants et soignants" />
        <meta property="og:description" content="COALA accompagne les transferts du quotidien. Soulage les aidants, sécurise la personne accompagnée. Fabriquée en France." />
        <meta property="og:url" content="https://blousecoala.fr/" />
        <meta property="og:site_name" content="COALA" />
        {/* À remplacer par une image sociale 1200×630 dédiée (visuel blouse COALA sur fond marine) */}
        <meta property="og:image" content="https://shop.connectlink.fr/cdn/shop/files/Logo_COALA_carre.png?width=1200&height=630&crop=center" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="COALA — Blouse de transfert" />
        <meta name="twitter:description" content="Soulage les aidants, sécurise les transferts. Fabriquée en France par Connect Link." />
        <meta name="twitter:image" content="https://shop.connectlink.fr/cdn/shop/files/Logo_COALA_carre.png?width=1200&height=630&crop=center" />
        <link rel="canonical" href="https://blousecoala.fr/" />
        <script type="application/ld+json">{JSON.stringify(organizationJsonLd)}</script>
      </Helmet>

      <NavBar />
      <main>
        <Hero />
        <LogosBar />
        <Problem />
        <Solution />
        <HowItWorks />
        <Parcours />
        <Preuves />
        <HomeFAQ />
        <CTAFinal />
      </main>
      <Footer />
    </div>
  );
}
