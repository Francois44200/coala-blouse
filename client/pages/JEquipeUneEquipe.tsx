import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

/* ── Icons (stroke 1.5, rounded caps) ── */
const ArrowIcon = ({ className = "" }: { className?: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
);
const MinusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
);
const HomeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12l9-9 9 9M5 10v9a1 1 0 0 0 1 1h4v-5h4v5h4a1 1 0 0 0 1-1v-9" /></svg>
);
const BuildingIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" /></svg>
);
const HospitalIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="15" rx="2" /><path d="M12 10v6M9 13h6M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" /></svg>
);
const HeartIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21C12 21 3 14 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 13-9 13z" /></svg>
);
const UsersIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2" /><circle cx="17" cy="9" r="2.6" /><path d="M3 20c1-3 3-4.5 6-4.5s5 1.5 6 4.5M15 20c.5-2 2-3 3.5-3s2.5 1 3 3" /></svg>
);
const WheelchairIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="1.5" /><path d="M9 9h6l1.5 6H8L9 9zM8 15a5 5 0 1 0 9 2" /></svg>
);
const ActivityIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
);
const StethoscopeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 6.5C4.5 4.57 6.07 3 8 3s3.5 1.57 3.5 3.5V13a4.5 4.5 0 0 0 9 0v-1.5" /><circle cx="20" cy="10" r="1.5" /></svg>
);
const ShieldIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V6l8-3z" /></svg>
);
const HandIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8a6 6 0 0 0 6 6h2c2.76 0 5-2.24 5-5v-3a2 2 0 0 0-2-2h-1" /></svg>
);
const LightbulbIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 1 7 7c0 2.5-1.3 4.7-3.3 6l-.7.5V18H9v-2.5l-.7-.5A7 7 0 0 1 12 2z" /></svg>
);
const PuzzleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 14.5a2 2 0 0 0 0-5M14.5 3.5a2 2 0 0 0-5 0M3.5 14.5a2 2 0 0 0 0-5M14.5 20.5a2 2 0 0 0-5 0" /><rect x="7" y="7" width="10" height="10" rx="1" /></svg>
);

/* ── Reveal hook ── */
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

/* ── JSON-LD ── */
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "COALA — Aide au transfert pour structures de soin",
  serviceType: "Aide au transfert pour structures de soin",
  description: "La blouse COALA équipe les professionnels de l'aide à domicile, EHPAD, hôpitaux et structures médico-sociales pour prévenir les TMS et sécuriser les transferts.",
  provider: {
    "@type": "Organization",
    name: "Connect Link",
    url: "https://connectlink.fr",
    address: { "@type": "PostalAddress", streetAddress: "70 rue du Docteur Yersin", addressLocality: "Loos", postalCode: "59120", addressCountry: "FR" },
  },
  areaServed: "FR",
};

/* ── Sections ── */

/* 1. Hero */
function Hero() {
  return (
    <section className="je-hero">
      <div className="c-container">
        <div className="je-hero-grid">
          <div className="c-reveal">
            <p className="c-eyebrow"><span className="c-dot" />Parcours professionnels · Structures de soin</p>
            <h1 className="c-h-display je-hero-title">
              Équipez vos équipes<br />avec une aide au<br />transfert <em>pensée<br />pour le terrain</em>.
            </h1>
            <p className="c-lede je-hero-lede">
              COALA s'intègre dans les pratiques de soin : prévention des TMS, sécurité des transferts,
              réduction de la pénibilité, participation active de la personne accompagnée.
            </p>
            <div className="je-hero-ctas">
              <Link to="/devis" className="c-btn c-btn--primary c-btn--lg">
                Demander un devis
              </Link>
              <Link to="/contact?type=demo" className="c-btn c-btn--secondary c-btn--lg">
                Organiser une démonstration
              </Link>
              <Link to="/comment-ca-marche" className="c-btn c-btn--ghost">
                Voir comment ça marche <ArrowIcon className="c-arr" />
              </Link>
            </div>
            <div className="je-hero-trust">
              {/* TODO: validate with Connect Link */}
              <span>Devis sous 48h</span>
              <span className="je-sep">·</span>
              <span>Formation dès 5 professionnels équipés</span>
              <span className="je-sep">·</span>
              {/* TODO: validate with Connect Link */}
              <span>Livraison groupée sur site</span>
            </div>
          </div>

          <div className="c-reveal je-hero-visual-wrap" style={{ transitionDelay: "120ms" }}>
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="je-visual">
      <div className="je-visual-stage" aria-hidden="true">
        <svg viewBox="0 0 400 460" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: "block", position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id="jvGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#173B66" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#0F2747" stopOpacity="1" />
            </linearGradient>
            <radialGradient id="jvHalo" cx="30%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#C97A52" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0F2747" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="460" fill="url(#jvGrad)" />
          <image
            href="https://cdn.builder.io/api/v1/image/assets%2F33a0e32dc3d5463190cd2187a5e32ffb%2F01b497e6c5b14ea095fe4b1e4cc1eb3e?format=webp&width=800"
            x="0"
            y="0"
            width="400"
            height="460"
            preserveAspectRatio="xMidYMid slice"
          />
          <rect width="400" height="460" fill="url(#jvHalo)" />
          {/* Decorative grid lines */}
          <line x1="0" y1="115" x2="400" y2="115" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          <line x1="0" y1="230" x2="400" y2="230" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          <line x1="0" y1="345" x2="400" y2="345" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          <line x1="100" y1="0" x2="100" y2="460" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          <line x1="200" y1="0" x2="200" y2="460" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          <line x1="300" y1="0" x2="300" y2="460" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        </svg>

        {/* Floating stat card */}
        <div className="je-visual-card je-visual-card--top">
          <div className="je-visual-card-eyebrow">Prévention TMS</div>
          <div className="je-visual-card-claim">Plus de flexion du dos pour porter</div>
          <div className="je-visual-card-desc">le patient participe, on l'accompagne</div>
        </div>

        <div className="je-visual-card je-visual-card--bot">
          <div className="je-visual-card-eyebrow">Structures équipées</div>
          <div style={{ display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap" }}>
            {["SAD", "EHPAD", "SSIAD", "HAD"].map((t) => (
              <span key={t} className="je-visual-pill">{t}</span>
            ))}
          </div>
        </div>

        <div className="je-visual-ref">COALA · Connect Link · France</div>
      </div>
    </div>
  );
}

/* 2. Pour quelles structures? */
const STRUCTURES = [
  { icon: <HomeIcon />, label: "SAD & associations d'aide à domicile" },
  { icon: <UsersIcon />, label: "Services d'aide et de soin à domicile (SAAD, SSIAD)" },
  { icon: <BuildingIcon />, label: "EHPAD & résidences autonomie" },
  { icon: <HospitalIcon />, label: "Hôpitaux & cliniques" },
  { icon: <ActivityIcon />, label: "Centres de rééducation & SSR" },
  { icon: <WheelchairIcon />, label: "Structures médico-sociales (FAM, MAS, foyers)" },
  { icon: <HeartIcon />, label: "Services hospitaliers à domicile (HAD)" },
  { icon: <StethoscopeIcon />, label: "Soignants indépendants & professions libérales" },
];

function Structures() {
  return (
    <section className="c-section-pad je-structures">
      <div className="c-container">
        <div className="je-struct-intro">
          <div className="c-reveal">
            <p className="c-eyebrow"><span className="c-dot" />Pour quelles structures ?</p>
            <h2 className="c-h1" style={{ marginTop: 16 }}>
              COALA s'adresse aux équipes qui accompagnent<br />
              des personnes dépendantes <em>au quotidien</em>.
            </h2>
          </div>
          <div className="je-struct-media c-reveal" style={{ transitionDelay: "120ms" }}>
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F33a0e32dc3d5463190cd2187a5e32ffb%2F1bc224f743604b689637e6eeadd9b29c?format=webp&width=900"
              alt="Équipe de soignantes équipées de la blouse COALA"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="je-struct-grid">
          {STRUCTURES.map((s, i) => (
            <div key={i} className="je-struct-card c-reveal" style={{ transitionDelay: `${Math.floor(i / 4) * 60}ms` }}>
              <span className="je-struct-icon">{s.icon}</span>
              <span className="je-struct-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3. Bénéfices professionnels */
const BENEFITS = [
  {
    icon: <ShieldIcon />,
    title: "Prévention des TMS",
    desc: "Réduit les efforts dynamiques des bras et du dos lors des transferts aidés, principaux risques de TMS du soin.",
  },
  {
    icon: <HandIcon />,
    title: "Sécurisation du geste",
    desc: "Interface soignant/patient plus fiable, prises externes sécurisantes.",
  },
  {
    icon: <UsersIcon />,
    title: "Participation du patient",
    desc: "Le potentiel de participation de la personne accompagnée est fortement augmenté.",
  },
  {
    icon: <ActivityIcon />,
    title: "Facilité d'intégration",
    desc: "Vêtement de travail léger (+200g), activable et désactivable en 5 secondes.",
  },
  {
    icon: <LightbulbIcon />,
    title: "Image d'innovation utile",
    desc: "Solution concrète, brevetée, conçue pour le terrain — pas un gadget.",
  },
  {
    icon: <PuzzleIcon />,
    title: "Complémentarité",
    desc: "S'inscrit en complément des aides mécaniques existantes, sans s'y substituer.",
  },
];

function Benefits() {
  return (
    <section className="c-section-pad-lg je-benefits">
      <div className="c-container">
        <div className="c-reveal" style={{ maxWidth: "640px", marginBottom: "56px" }}>
          <p className="c-eyebrow"><span className="c-dot" />Bénéfices professionnels</p>
          <h2 className="c-h1" style={{ marginTop: 16 }}>
            Pourquoi vos équipes<br />vont <em>l'adopter</em>.
          </h2>
        </div>
        <div className="je-benefits-grid">
          {BENEFITS.map((b, i) => (
            <article key={i} className="je-benefit-card c-reveal" style={{ transitionDelay: `${Math.floor(i / 3) * 80}ms` }}>
              <span className="je-benefit-icon">{b.icon}</span>
              <h3 className="c-h3 je-benefit-title">{b.title}</h3>
              <p className="je-benefit-desc">{b.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3bis. Aides financières */
const FUNDINGS = [
  {
    rate: "80 à 100 %",
    title: "ARS, Conseil Départemental et complémentaires",
    body: "La blouse COALA est éligible à des financements entre 80 % et 100 % par CNR, CLACT et CPOM de l'ARS, également via des dotations complémentaires de votre Conseil Départemental et via votre mutuelle ou votre assureur en santé prévoyance collective.",
  },
  {
    rate: "85 %",
    title: "FIPU CARSAT · prévention de la désinsertion professionnelle",
    body: "COALA est éligible au titre de la prévention de la désinsertion professionnelle (PDP) à des prises en charge de 85 % par le FIPU CARSAT, via une préconisation de la médecine du travail (aménagement de poste / annexe 4).",
  },
];

function Fundings() {
  return (
    <section className="c-section-pad je-fundings" id="aides">
      <div className="c-container">
        <div className="c-reveal" style={{ maxWidth: "680px" }}>
          <p className="c-eyebrow"><span className="c-dot" />Aides financières</p>
          <h2 className="c-h1" style={{ marginTop: 16 }}>
            Financez l'équipement<br />de vos <em>équipes</em>.
          </h2>
          <p className="c-lede" style={{ marginTop: 20, maxWidth: "54ch" }}>
            Une synthèse des aides financières mobilisables pour équiper vos professionnels avec COALA.
          </p>
        </div>

        <div className="je-fundings-grid">
          {FUNDINGS.map((f, i) => (
            <article key={f.title} className="je-funding-card c-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="je-funding-rate">{f.rate}</span>
              <h3 className="je-funding-title">{f.title}</h3>
              <p className="je-funding-body">{f.body}</p>
            </article>
          ))}
        </div>

        <p className="je-funding-note c-reveal">
          Nous vous accompagnons dans le montage de votre dossier.{" "}
          <Link to="/devis">Demandez un devis</Link> ou consultez notre page{" "}
          <Link to="/facture-aides-subventions">aides &amp; subventions</Link>.
        </p>
      </div>
    </section>
  );
}

/* 4. Technique d'utilisation */
const TECHNIQUE_STEPS = [
  "Conserver le dos bien droit en guidant le patient à se pencher vers vous.",
  "Fléchir légèrement les hanches et les genoux.",
  "Écarter les pieds pour augmenter votre stabilité.",
  "Engager des mouvements de fentes avant et arrière pour accompagner le déplacement.",
];

function Technique() {
  return (
    <section className="c-section-pad je-technique">
      <div className="c-container">
        <div className="je-technique-grid">
          <div className="c-reveal">
            <p className="c-eyebrow"><span className="c-dot" />Technique d'utilisation</p>
            <h2 className="c-h1" style={{ marginTop: 16 }}>
              Une technique simple à intégrer<br />dans vos <em>pratiques</em>.
            </h2>
            <ol className="je-steps-list">
              {TECHNIQUE_STEPS.map((step, i) => (
                <li key={i} className="je-step">
                  <span className="je-step-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="je-step-text">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="c-reveal je-technique-note" style={{ transitionDelay: "120ms" }}>
            <div className="je-technique-note-inner">
              <p className="je-technique-note-eyebrow">L'approche collaborative</p>
              <p className="je-technique-note-body">
                La blouse COALA s'inscrit dans une approche collaborative du transfert : le patient
                s'accroche aux poignées et participe activement à son mouvement. L'effort est partagé,
                la dignité est préservée, la relation soignant-soigné est renforcée.
              </p>
              <Link to="/comment-ca-marche" className="c-btn c-btn--ghost" style={{ marginTop: "24px" }}>
                Voir tous les cas d'usage <ArrowIcon className="c-arr" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 5. Processus de déploiement */
const DEPLOY_STEPS = [
  { n: "01", title: "Échange", body: "Premier contact pour comprendre vos besoins et votre contexte terrain." },
  { n: "02", title: "Démonstration ou essai", body: "Présentation produit avec votre équipe, possibilité d'essai sur site." },
  { n: "03", title: "Choix des tailles", body: "Évaluation des tailles à équiper sur la base de votre effectif." },
  { n: "04", title: "Devis ou commande groupée", body: "Proposition commerciale adaptée au volume et au calendrier." },
  { n: "05", title: "Accompagnement à l'usage", body: "Formation initiale et supports d'utilisation pour vos équipes." },
  { n: "06", title: "Retour terrain", body: "Suivi de l'usage et adaptation si nécessaire." },
];

function DeployProcess() {
  return (
    <section className="c-section-pad-lg je-deploy">
      <div className="c-container">
        <div className="c-reveal" style={{ maxWidth: "640px", marginBottom: "56px" }}>
          <p className="c-eyebrow"><span className="c-dot" />Processus de déploiement</p>
          <h2 className="c-h1" style={{ marginTop: 16 }}>
            Comment nous déployons<br />COALA <em>chez vous</em>.
          </h2>
        </div>
        <div className="je-deploy-grid">
          {DEPLOY_STEPS.map((s, i) => (
            <div key={i} className="je-deploy-step c-reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="je-deploy-num">{s.n}</div>
              <div className="je-deploy-connector" aria-hidden="true" />
              <h3 className="je-deploy-title">{s.title}</h3>
              <p className="je-deploy-body">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 6. Partenariats */
function Partnerships() {
  return (
    <section className="c-section-pad je-partnerships">
      <div className="c-container">
        <div className="je-partnerships-inner c-reveal">
          <div>
            <p className="c-eyebrow"><span className="c-dot" />Partenariats industriels &amp; revente</p>
            <h2 className="c-h2" style={{ marginTop: 14 }}>
              Nous développons des partenariats<br />avec les acteurs de la santé.
            </h2>
            <p className="je-partnerships-body">
              Connect Link développe des partenariats avec les acteurs de la santé et de l'industrie
              textile : revente, co-développement produit, collaboration industrielle, licence de marque.
            </p>
            <Link to="/contact?type=partenariat" className="c-btn c-btn--ghost" style={{ marginTop: "24px" }}>
              Discuter d'un partenariat <ArrowIcon className="c-arr" />
            </Link>
          </div>
          <figure className="je-partnerships-photo">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F33a0e32dc3d5463190cd2187a5e32ffb%2Fd1dd2c2d8a03430bab49fb03cf043215?format=webp&width=800"
              alt="Soignante portant la blouse COALA"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="je-partnerships-caption">
              <span className="je-partnerships-caption-title">COALA</span>
              <span className="je-partnerships-caption-sub">Innovation française brevetée</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* 7. Preuves & confiance — logo placeholders */
const TRUST_LOGOS = [
  "VYV3 PaysLoire", "ADMR", "Groupe AHNAC", "French Tech",
  "Silver Surfer", "Innovation & Prévention", "Silver Eco Festival",
  "AG2R La Mondiale", "BPI France", "Métropole Européenne de Lille",
  "Euramaterials",
];

function TrustSection() {
  return (
    <section className="je-trust">
      <div className="c-container">
        <div className="c-reveal">
          <p className="je-trust-label">Des structures de soin et des partenaires nous font confiance</p>
          <div className="je-trust-logos" aria-label="Partenaires et structures utilisatrices">
            {TRUST_LOGOS.map((name) => (
              <div key={name} className="je-trust-logo" aria-label={name}>
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 8. FAQ pros */
const FAQ_PROS = [
  {
    q: "Peut-on organiser une démonstration ?",
    a: /* TODO: validate with Connect Link */ "Oui, nous organisons des démonstrations sur site ou en visio avec votre équipe. Contactez-nous via le formulaire « Organiser une démonstration » et nous vous revenons sous 48h ouvrées pour caler un créneau.",
  },
  {
    q: "COALA est-elle adaptée aux EHPAD ?",
    a: /* TODO: validate with Connect Link */ "Oui. COALA est déjà déployée dans plusieurs EHPAD. Elle répond aux exigences de traçabilité et d'hygiène (lavage à 40°C et séchage délicat), et s'inscrit dans les démarches de prévention des TMS soignants portées par les médecins coordonnateurs.",
  },
  {
    q: "COALA est-elle adaptée aux services à domicile ?",
    a: /* TODO: validate with Connect Link */ "Tout à fait. C'est même le contexte pour lequel elle a d'abord été conçue. Légère (+280g), elle s'intègre facilement dans le sac de l'auxiliaire. La formation peut se faire en visio ou lors d'une réunion d'équipe.",
  },
  {
    q: "Peut-on former une équipe ?",
    a: "Oui. La formation devient utile à partir de 5 professionnels équipés. Elle est animée par un ergonome ou un ergothérapeute du réseau COALA, et le support de formation est transmis à l'équipe.",
  },
  {
    q: "Existe-t-il des tarifs pour commandes groupées ?",
    a: /* TODO: validate with Connect Link */ "Oui, des tarifs dégressifs sont disponibles à partir de 10 unités. Livraison groupée sur site, référent dédié, et accompagnement sur la durée pour les structures à partir de 50 blouses. Demandez un devis personnalisé.",
  },
  {
    q: "Peut-on devenir revendeur ?",
    a: /* TODO: validate with Connect Link */ "Connect Link sélectionne des partenaires revendeurs dans les secteurs de la santé, du matériel médical et de l'industrie textile. Contactez-nous via le formulaire partenariat pour présenter votre structure et discuter des modalités.",
  },
];

function FaqPros() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const toggle = (i: number) => setOpenIdx((prev) => (prev === i ? null : i));

  return (
    <section className="c-section-pad-lg je-faq">
      <div className="c-container">
        <div className="je-faq-grid">
          <div className="c-reveal je-faq-header">
            <p className="c-eyebrow"><span className="c-dot" />Questions des professionnels</p>
            <h2 className="c-h1" style={{ marginTop: 16 }}>
              Ce que nous demandent<br />les <em>équipes terrain</em>.
            </h2>
            <Link to="/faq" className="c-btn c-btn--ghost" style={{ marginTop: "24px" }}>
              Voir toutes les questions <ArrowIcon className="c-arr" />
            </Link>
          </div>

          <div className="je-faq-list c-reveal" style={{ transitionDelay: "100ms" }}>
            {FAQ_PROS.map((item, i) => {
              const isOpen = openIdx === i;
              const btnId = `je-faq-btn-${i}`;
              const panelId = `je-faq-panel-${i}`;
              return (
                <div key={i} className="fq-item">
                  <button
                    id={btnId}
                    className="fq-item-btn"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(i)}
                  >
                    <span>{item.q}</span>
                    <span className={`fq-item-icon${isOpen ? " fq-item-icon--open" : ""}`}>
                      {isOpen ? <MinusIcon /> : <PlusIcon />}
                    </span>
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`fq-item-answer${isOpen ? " fq-item-answer--open" : ""}`}
                  >
                    <p>{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 9. Final CTA */
function FinalCta() {
  return (
    <section className="je-final-cta">
      <div className="c-container">
        <div className="je-final-cta-inner c-reveal">
          <p className="c-eyebrow je-final-cta-eyebrow"><span className="c-dot" />Prêt à équiper vos équipes ?</p>
          <h2 className="c-h1 je-final-cta-title">
            Devis sous 48h,<br />démonstration sur site<br /><em>possible</em>.
          </h2>
          <p className="je-final-cta-sub">
            Accompagnement personnalisé · Formation incluse · Suivi terrain
          </p>
          <div className="je-final-cta-btns">
            <Link to="/devis" className="c-btn c-btn--accent c-btn--lg">
              Demander un devis
            </Link>
            <Link to="/contact?type=demo" className="c-btn je-btn-outline c-btn--lg">
              Organiser une démonstration
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── CrossLink ── */
function CrossLink() {
  const items = [
    { eyebrow: "Le produit en détail", title: "Fiche produit complète", to: "/la-blouse-coala" },
    { eyebrow: "Des questions ?", title: "FAQ complète", to: "/faq" },
    { eyebrow: "Avis terrain", title: "Lire les témoignages", to: "/preuves-resultats" },
  ];
  return (
    <section className="fp-crosslink">
      <div className="fp-crosslink-grid">
        {items.map((item, i) => (
          <Link key={i} to={item.to} className="fp-crosslink-card c-reveal" style={{ transitionDelay: `${i * 60}ms` }}>
            <div>
              <div className="fp-crosslink-eyebrow">{item.eyebrow}</div>
              <div className="fp-crosslink-title">{item.title}</div>
            </div>
            <div className="fp-crosslink-arrow" aria-hidden="true">
              <ArrowIcon className="c-arr" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ── Page root ── */
export default function JEquipeUneEquipe() {
  useReveal();

  return (
    <div className="coala-page">
      <Helmet>
        <title>COALA pour les pros — Équipez vos équipes soignantes</title>
        <meta name="description" content="COALA, l'aide textile au transfert pour vos équipes : prévention TMS, sécurisation des transferts, démonstration, devis. Adaptée aux ADMR, EHPAD, hôpitaux et services à domicile." />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="COALA pour les professionnels — Équipez vos équipes" />
        <meta property="og:description" content="Prévention TMS, sécurisation des transferts : la blouse COALA pour ADMR, EHPAD, hôpitaux et services à domicile. Devis sous 48h." />
        <meta property="og:url" content="https://blousecoala.fr/j-equipe-une-equipe" />
        <meta property="og:site_name" content="COALA" />
        {/* À remplacer par une image 1200×630 dédiée (soignant EHPAD, ambiance pro) */}
        <meta property="og:image" content="https://shop.connectlink.fr/cdn/shop/files/Logo_COALA_carre.png?width=1200&height=630&crop=center" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="COALA pour les professionnels" />
        <meta name="twitter:description" content="La blouse de transfert pour ADMR, EHPAD, hôpitaux. Devis sous 48h." />
        <meta name="twitter:image" content="https://shop.connectlink.fr/cdn/shop/files/Logo_COALA_carre.png?width=1200&height=630&crop=center" />
        <link rel="canonical" href="https://blousecoala.fr/j-equipe-une-equipe" />
        <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>
      </Helmet>

      <NavBar />
      <main>
        <Hero />
        <Structures />
        <Benefits />
        <Fundings />
        <Technique />
        <DeployProcess />
        <Partnerships />
        <TrustSection />
        <FaqPros />
        <FinalCta />
        <CrossLink />
      </main>
      <Footer />
    </div>
  );
}
