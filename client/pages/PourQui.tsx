import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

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

const ArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const UserIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
  </svg>
);
const TeamIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="9" cy="8" r="3.2" /><circle cx="17" cy="9" r="2.6" />
    <path d="M3 20c1-3 3-4.5 6-4.5s5 1.5 6 4.5M15 20c.5-2 2-3 3.5-3s2.5 1 3 3" />
  </svg>
);

export default function PourQui() {
  useReveal();

  return (
    <div className="coala-page">
      <Helmet>
        <title>Pour qui — COALA pour aidants et professionnels</title>
        <meta name="description" content="COALA s'adresse aux aidants familiaux qui accompagnent un proche, et aux professionnels de santé qui équipent leurs équipes." />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Pour qui — COALA pour aidants et professionnels" />
        <meta property="og:description" content="COALA accompagne les aidants familiaux à domicile et équipe les professionnels de santé (ADMR, EHPAD, hôpitaux)." />
        <meta property="og:url" content="https://blousecoala.fr/pour-qui" />
        <meta property="og:site_name" content="COALA" />
        <meta property="og:image" content="https://shop.connectlink.fr/cdn/shop/files/Logo_COALA_carre.png?width=1200&height=630&crop=center" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pour qui — COALA" />
        <meta name="twitter:description" content="COALA pour les aidants familiaux et les professionnels de santé." />
        <meta name="twitter:image" content="https://shop.connectlink.fr/cdn/shop/files/Logo_COALA_carre.png?width=1200&height=630&crop=center" />
        <link rel="canonical" href="https://blousecoala.fr/pour-qui" />
      </Helmet>
      <NavBar />
      <main>
        {/* Hero */}
        <section className="pq-hero">
          <div className="c-container">
            <div className="c-reveal pq-hero-inner">
              <p className="c-eyebrow"><span className="c-dot" />Deux parcours, une même blouse</p>
              <h1 className="c-h-display pq-hero-title">
                Pour qui COALA<br />est-elle <em>conçue</em> ?
              </h1>
              <p className="c-lede pq-hero-lede">
                COALA s'adresse à toutes celles et ceux qui accompagnent des transferts au quotidien — à domicile comme en structure de soin.
              </p>
            </div>
          </div>
        </section>

        {/* Two cards */}
        <section className="c-section-pad-lg">
          <div className="c-container">
            <div className="pq-cards-grid">
              {/* Card 1 — aidant familial */}
              <article className="pq-card c-reveal">
                <div className="pq-card-icon pq-card-icon--warm">
                  <UserIcon />
                </div>
                <div className="pq-card-body">
                  <p className="pq-card-eyebrow">Aidant familial</p>
                  <h2 className="c-h2 pq-card-title">J'aide un proche</h2>
                  <p className="pq-card-desc">
                    Vous aidez un parent, un conjoint ou un proche à se lever, se déplacer, se laver. Ces gestes sont quotidiens, souvent seul·e, et physiquement exigeants. COALA protège votre dos et sécurise la personne que vous accompagnez.
                  </p>
                  <ul className="pq-card-list">
                    <li>À domicile, sans formation préalable</li>
                    <li>Seul·e ou à deux aidants</li>
                    <li>Retour gratuit 30 jours</li>
                  </ul>
                  <Link to="/j-aide-un-proche" className="c-btn c-btn--primary c-btn--lg pq-card-cta">
                    Découvrir le parcours aidant <ArrowIcon />
                  </Link>
                </div>
              </article>

              {/* Card 2 — professionnel */}
              <article className="pq-card pq-card--navy c-reveal" style={{ transitionDelay: "100ms" }}>
                <div className="pq-card-icon pq-card-icon--blue">
                  <TeamIcon />
                </div>
                <div className="pq-card-body">
                  <p className="pq-card-eyebrow">Structure de soin</p>
                  <h2 className="c-h2 pq-card-title">J'équipe une équipe</h2>
                  <p className="pq-card-desc">
                    Vous gérez une équipe d'auxiliaires de vie, d'aides-soignants, de personnels d'EHPAD ou d'hôpital. COALA s'intègre dans vos pratiques de soin, réduit les TMS et sécurise chaque transfert.
                  </p>
                  <ul className="pq-card-list">
                    <li>ADMR, SAAD, EHPAD, hôpitaux</li>
                    <li>Formation et accompagnement inclus</li>
                    <li>Devis personnalisé sous 48h</li>
                  </ul>
                  <Link to="/j-equipe-une-equipe" className="c-btn c-btn--accent c-btn--lg pq-card-cta">
                    Découvrir le parcours pro <ArrowIcon />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="c-section-pad pq-bottom">
          <div className="c-container">
            <div className="c-reveal pq-bottom-inner">
              <p className="c-lede" style={{ color: "var(--ink-2)" }}>
                Une question sur le bon choix pour votre situation ?
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "24px" }}>
                <Link to="/faq" className="c-btn c-btn--secondary">Voir la FAQ</Link>
                <Link to="/contact" className="c-btn c-btn--ghost">Nous écrire <ArrowIcon /></Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
