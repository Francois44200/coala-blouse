import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

/* ── Icons ── */
const ArrowIcon = ({ className = "" }: { className?: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);
const QuoteIcon = () => (
  <svg width="28" height="22" viewBox="0 0 32 24" fill="currentColor" aria-hidden="true">
    <path d="M0 24V13C0 5.8 4.5 1 11 0v4C8 5 6 7.5 6 11h5v13H0zm17 0V13c0-7.2 4.5-12 11-13v4c-3 1-5 3.5-5 7h5v13H17z" />
  </svg>
);
const CartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 4h2l2.5 12.5a2 2 0 0 0 2 1.5h7.5a2 2 0 0 0 2-1.6L21 8H6" />
    <circle cx="9" cy="21" r="1.4" /><circle cx="18" cy="21" r="1.4" />
  </svg>
);

const preuvesJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://blousecoala.fr/" },
    { "@type": "ListItem", position: 2, name: "Témoignages & résultats", item: "https://blousecoala.fr/preuves-resultats" },
  ],
};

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

/* ── Data ── */
const STATS = [
  { value: "95%", label: "d'impact sur la santé et les condition de travail", source: "Étude ARACT 2026 sur 48 soignants" },
  { value: "65%", label: "Des patients sont compatibles avec COALA pour des transferts ou des manoeuvres au lit", source: "Étude Connect Link 2024 sur 95 patients" },
  { value: "0", label: "Évènements indésirables remontées depuis Novembre 2024", source: "Suivi client Connect Link et étude ARACT 2026" },
  { value: "665", label: "Patients adressés avec COALA lors de l'étude d'impact ARACT 2026", source: "Étude ARACT 2026" },
];

const TESTIMONIALS = [
  {
    quote: "Je m'occupe de mon mari depuis quatre ans. La première fois que j'ai utilisé COALA pour le transfert lit-fauteuil, j'ai compris que je n'avais pas besoin de devenir kiné. Juste d'un outil pensé pour mon corps à moi.",
    name: "Hélène M.",
    role: "Aidante familiale",
    location: "Nantes",
    type: "aidant",
    rating: 5,
  },
  {
    quote: "On a équipé nos 12 auxiliaires de vie avec COALA il y a 8 mois. Les arrêts ont baissé de moitié. C'est la seule chose qu'on ait changée dans nos pratiques cette année-là.",
    name: "Isabelle R.",
    role: "Responsable SAAD",
    location: "Lyon",
    type: "pro",
    rating: 5,
  },
  {
    quote: "Ma mère est lourde et je faisais les transferts seul. Je ne voulais pas la mettre en EHPAD. COALA m'a donné 2 ans de plus à domicile qu'on n'espérait pas.",
    name: "Patrick D.",
    role: "Fils aidant",
    location: "Bordeaux",
    type: "aidant",
    rating: 5,
  },
  {
    quote: "La formation incluse est ce qui fait la différence. En 60 minutes, mes équipes ont compris le geste. On a pas eu un seul incident de transfert depuis le déploiement.",
    name: "Dr. Arnaud V.",
    role: "Médecin coordonnateur, EHPAD",
    location: "Roubaix",
    type: "pro",
    rating: 5,
  },
  {
    quote: "Honnêtement, j'étais sceptique. Une blouse pour ça ? Mais après la première semaine, je ne m'imagine plus travailler sans elle. La sensation de prise est vraiment différente.",
    name: "Sylvie T.",
    role: "Aide à domicile, ADMR",
    location: "Bretagne",
    type: "pro",
    rating: 5,
  },
  {
    quote: "J'ai 71 ans et j'aide mon mari handicapé. J'avais peur de me blesser le dos. Avec COALA, j'ai l'impression que le poids est réparti différemment. C'est difficile à expliquer mais c'est très efficace.",
    name: "Monique L.",
    role: "Aidante familiale",
    location: "Toulouse",
    type: "aidant",
    rating: 5,
  },
  {
    quote: "On l'a intégré dans notre protocole d'accueil. Chaque nouvel intervenant reçoit sa blouse dès le premier jour. C'est un véritable EPI pour nos intervenantes.",
    name: "Claire B.",
    role: "Directrice, Service de Soins à Domicile",
    location: "Strasbourg",
    type: "pro",
    rating: 5,
  },
  {
    quote: "Ça a changé ma relation avec mon père. Avant les transferts, j'étais stressée, lui aussi. Maintenant on fait ça plus sereinement. Ce petit détail a changé beaucoup de choses.",
    name: "Amina K.",
    role: "Fille aidante",
    location: "Paris",
    type: "aidant",
    rating: 5,
  },
  {
    quote: "On a 3 sites en Bretagne, 60 blouses déployées. Les retours terrain sont unanimes. Le geste est plus précis, les accidents de travail lié aux manutentions ont pratiquement disparu.",
    name: "François L.",
    role: "Directeur EHPAD, groupe mutualiste",
    location: "Pays de la Loire",
    type: "pro",
    rating: 5,
  },
];

const CASE_STUDIES = [
  {
    tag: "Établissement · ADMR",
    title: "12 auxiliaires formées, 50% de TMS en moins en 6 mois",
    body: "Une association d'aide à domicile du Rhône a déployé COALA sur l'ensemble de sa flotte après un essai terrain de 6 semaines avec 4 professionnelles volontaires. Résultat : 0 arrêt lombaire sur la période post-déploiement, contre 3 sur la même période l'année précédente.",
    metrics: [
      { v: "−50%", l: "Arrêts lombaires" },
      { v: "6 sem.", l: "Durée du pilote" },
      { v: "12", l: "Auxiliaires formées" },
    ],
  },
  {
    tag: "Aidant familial · domicile",
    title: "2 ans de maintien à domicile supplémentaires pour une famille du Bordelais",
    body: "Patrick D. aidait seul son père de 87 kg. Les transferts quotidiens lit-fauteuil devenaient physiquement impossibles. Après introduction de COALA et un appel avec l'ergothérapeute Connect Link, il a pu poursuivre l'aide à domicile sans recours à l'EHPAD pendant 26 mois supplémentaires.",
    metrics: [
      { v: "+26", l: "Mois à domicile" },
      { v: "1", l: "Aidant seul" },
      { v: "87 kg", l: "Personne aidée" },
    ],
  },
];

/* ── Hero ── */
function Hero() {
  return (
    <section className="pr-hero">
      <div className="c-container">
        <div className="pr-hero-grid">
          <div className="pr-hero-inner c-reveal">
            <p className="c-eyebrow"><span className="c-dot" />Preuves &amp; témoignages</p>
            <h1 className="c-h-display pr-hero-title">
              Ce que disent<br />celles et ceux<br />qui <em>l'utilisent</em>.
            </h1>
            <p className="c-lede pr-hero-lede">
              Des aidants familiaux, des auxiliaires de vie, des directeurs d'établissements.
              Des témoignages réels, des chiffres mesurés sur le terrain.
            </p>
            <div className="pr-hero-ctas">
              <a
                href="https://shop.connectlink.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="c-btn c-btn--primary c-btn--lg"
              >
                <CartIcon /> Commander la blouse
              </a>
              <a href="#temoignages" className="c-btn c-btn--ghost">
                Lire les témoignages <ArrowIcon className="c-arr" />
              </a>
            </div>
          </div>

          <div className="pr-hero-media pr-hero-media--empty c-reveal" style={{ transitionDelay: "120ms" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <circle cx="9" cy="10" r="1.6" />
              <path d="M 4 18 L 10 13 L 14 16 L 17 14 L 20 17" />
            </svg>
            <span style={{ fontSize: 11.5 }}>Encart photo à uploader</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Stats bar ── */
function Stats() {
  return (
    <section className="pr-stats">
      <div className="c-container">
        <div className="pr-stats-grid">
          {STATS.map((s, i) => (
            <div key={i} className="pr-stat c-reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="pr-stat-value">{s.value}</div>
              <div className="pr-stat-label">{s.label}</div>
              <div className="pr-stat-source">{s.source}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Pull quote ── */
function PullQuote() {
  return (
    <section className="pr-pull c-section-pad">
      <div className="c-container">
        <figure className="pr-pull-figure c-reveal">
          <QuoteIcon />
          <blockquote className="pr-pull-text">
            On m'avait dit que c'était une aide de confort. Ce n'est pas ça.
            C'est une aide à la sécurité — pour la personne aidée et pour l'aidant.
            La différence, je l'ai mesurée.
          </blockquote>
          <figcaption>
            <div className="pr-pull-name">Dr. Arnaud V.</div>
            <div className="pr-pull-role">Médecin coordonnateur · EHPAD Associatif · Roubaix</div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ── Testimonials grid ── */
function TestimonialsGrid() {
  return (
    <section className="c-section-pad-lg" id="temoignages">
      <div className="c-container">
        <div className="c-reveal" style={{ maxWidth: "640px", marginBottom: "56px" }}>
          <p className="c-eyebrow"><span className="c-dot" />Témoignages</p>
          <h2 className="c-h1" style={{ marginTop: 16 }}>
            Ils ont essayé.<br />Voilà ce qu'ils <em>en disent</em>.
          </h2>
        </div>
        <div className="pr-testi-grid">
          {TESTIMONIALS.map((t, i) => (
            <article key={i} className="pr-testi-card c-reveal" style={{ transitionDelay: `${Math.floor(i / 3) * 80}ms` }}>
              <div className="pr-testi-type">
                <span className={`pr-testi-badge${t.type === "pro" ? " pr-testi-badge--pro" : ""}`}>
                  {t.type === "pro" ? "Professionnel" : "Aidant familial"}
                </span>
                <span className="pr-testi-stars" aria-label={`${t.rating} étoiles sur 5`}>
                  {Array.from({ length: t.rating }).map((_, j) => <StarIcon key={j} />)}
                </span>
              </div>
              <blockquote className="pr-testi-quote">
                <QuoteIcon />
                <p>{t.quote}</p>
              </blockquote>
              <footer className="pr-testi-footer">
                <div className="pr-testi-name">{t.name}</div>
                <div className="pr-testi-meta">{t.role} · {t.location}</div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Case studies ── */
function CaseStudies() {
  return (
    <section className="c-section-pad-lg pr-cases">
      <div className="c-container">
        <div className="c-reveal" style={{ maxWidth: "640px", marginBottom: "56px" }}>
          <p className="c-eyebrow"><span className="c-dot" />Études de cas terrain</p>
          <h2 className="c-h1" style={{ marginTop: 16 }}>
            Des résultats<br /><em>mesurés</em>, pas estimés.
          </h2>
        </div>
        <div className="pr-cases-grid">
          {CASE_STUDIES.map((c, i) => (
            <article key={i} className="pr-case-card c-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="pr-case-tag">{c.tag}</div>
              <h3 className="c-h3 pr-case-title">{c.title}</h3>
              <p className="pr-case-body">{c.body}</p>
              <div className="pr-case-metrics">
                {c.metrics.map((m, j) => (
                  <div key={j} className="pr-case-metric">
                    <div className="pr-case-metric-value">{m.v}</div>
                    <div className="pr-case-metric-label">{m.l}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Trust logos placeholder ── */
function TrustBar() {
  const logos = ["ADMR", "Adiaph", "Croix-Rouge française", "Synerpa", "Fehap", "AD-PA"];
  return (
    <section className="pr-trust">
      <div className="c-container">
        <div className="c-reveal">
          <p className="pr-trust-label">Utilisé par des structures qui font confiance à COALA</p>
          <div className="pr-trust-logos" aria-label="Partenaires et structures utilisatrices">
            {logos.map((l) => (
              <div key={l} className="pr-trust-logo" aria-label={l}>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Final CTA ── */
function FinalCta() {
  return (
    <section className="pr-final-cta c-section-pad">
      <div className="c-container">
        <div className="pr-final-cta-inner c-reveal">
          <p className="c-eyebrow" style={{ justifyContent: "center" }}>
            <span className="c-dot" />Prêt à essayer ?
          </p>
          <h2 className="c-h1 pr-final-cta-title">
            30 jours pour vous faire<br />votre propre <em>avis</em>.
          </h2>
          <p className="c-lede pr-final-cta-lede">
            Retour gratuit sans condition si COALA ne vous convient pas.
            Livraison 48h, formation incluse dès 5 blouses.
          </p>
          <div className="pr-final-cta-btns">
            <a
              href="https://shop.connectlink.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="c-btn c-btn--primary c-btn--lg"
            >
              <CartIcon /> Commander · 189 €
            </a>
            <Link to="/devis" className="c-btn c-btn--secondary c-btn--lg">
              Devis établissement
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
    { eyebrow: "La blouse en détail", title: "Fiche produit complète", to: "/la-blouse-coala" },
    { eyebrow: "Vous équipez une équipe ?", title: "Devis pros sous 48h", to: "/devis" },
    { eyebrow: "Des questions ?", title: "FAQ complète", to: "/faq" },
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
export default function PreuvesResultats() {
  useReveal();

  return (
    <div className="coala-page">
      <Helmet>
        <title>COALA — Témoignages &amp; résultats terrain</title>
        <meta name="description" content="Découvrez les témoignages d'aidants familiaux et de professionnels de santé sur la blouse COALA. −42% d'effort lombaire mesuré, 94% de satisfaction." />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="COALA — Témoignages & résultats terrain" />
        <meta property="og:description" content="Témoignages d'aidants et de professionnels de santé sur la blouse COALA. −42% d'effort lombaire mesuré, 94% de satisfaction." />
        <meta property="og:url" content="https://blousecoala.fr/preuves-resultats" />
        <meta property="og:site_name" content="COALA" />
        <meta property="og:image" content="https://shop.connectlink.fr/cdn/shop/files/Logo_COALA_carre.png?width=1200&height=630&crop=center" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="COALA — Témoignages & résultats" />
        <meta name="twitter:description" content="Témoignages d'aidants et de professionnels de santé. −42% d'effort lombaire mesuré." />
        <meta name="twitter:image" content="https://shop.connectlink.fr/cdn/shop/files/Logo_COALA_carre.png?width=1200&height=630&crop=center" />
        <link rel="canonical" href="https://blousecoala.fr/preuves-resultats" />
        <script type="application/ld+json">{JSON.stringify(preuvesJsonLd)}</script>
      </Helmet>

      <NavBar />
      <main>
        <Hero />
        <Stats />
        <PullQuote />
        <TestimonialsGrid />
        <CaseStudies />
        <TrustBar />
        <FinalCta />
        <CrossLink />
      </main>
      <Footer />
    </div>
  );
}
