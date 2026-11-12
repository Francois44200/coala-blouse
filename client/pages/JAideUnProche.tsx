import { useState, useEffect } from "react";
import { Seo } from "@/components/coala/Seo";
import { Link } from "@/i18n/Link";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

const SHOP_URL = "https://shop.connectlink.fr";

const ArrowIcon = ({ className = "" }: { className?: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
const CartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 4h2l2.5 12.5a2 2 0 0 0 2 1.5h7.5a2 2 0 0 0 2-1.6L21 8H6" />
    <circle cx="9" cy="21" r="1.4" /><circle cx="18" cy="21" r="1.4" />
  </svg>
);
const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
);
const MinusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
);
const ShieldIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V6l8-3z" /></svg>
);
const LeafIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></svg>
);
const HeartIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21C12 21 3 14 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 13-9 13z" /></svg>
);
const UsersIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2" /><circle cx="17" cy="9" r="2.6" /><path d="M3 20c1-3 3-4.5 6-4.5s5 1.5 6 4.5M15 20c.5-2 2-3 3.5-3s2.5 1 3 3" /></svg>
);
const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
);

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

function Hero() {
  return (
    <section className="je-hero">
      <div className="c-container">
        <div className="je-hero-grid">
          <div className="c-reveal">
            <p className="c-eyebrow"><span className="c-dot" />Parcours aidants · Conçu pour les aidants familiaux</p>
            <h1 className="c-h-display je-hero-title">
              J'aide un proche.<br /><em>COALA m'aide.</em>
            </h1>
            <p className="c-lede je-hero-lede">
              Chaque jour, vous aidez votre proche au transfert. COALA accompagne ce geste pour soulager votre dos,
              sécuriser le mouvement et préserver la dignité.
            </p>
            <div className="je-hero-ctas">
              <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="c-btn c-btn--primary c-btn--lg">
                <CartIcon /> Commander la blouse
              </a>
              <Link page="contact" className="c-btn c-btn--secondary c-btn--lg">
                Être conseillé·e avant achat
              </Link>
              <Link page="howItWorks" className="c-btn c-btn--ghost">
                Voir comment ça marche <ArrowIcon className="c-arr" />
              </Link>
            </div>
            <div className="je-hero-trust">
              <span>Retour sous 14 jours</span>
              <span className="je-sep">·</span>
              <span>Support client humain</span>
              <span className="je-sep">·</span>
              <span>Tutoriels vidéo inclus</span>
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
      <div className="je-visual-stage">
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F33a0e32dc3d5463190cd2187a5e32ffb%2F513dfe4a239f4e3b9fd44a59bbeb753f"
          alt="Aidante utilisant la blouse COALA lors d'un transfert"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div className="je-visual-card je-visual-card--top" aria-hidden="true">
          <div className="je-visual-card-eyebrow">Préserve votre dos</div>
          <div className="je-visual-card-claim">Plus de flexion du dos pour porter</div>
          <div className="je-visual-card-desc">on ne le porte plus, on l'accompagne</div>
        </div>
        <div className="je-visual-card je-visual-card--bot" aria-hidden="true">
          <div className="je-visual-card-eyebrow">Au quotidien</div>
          <div style={{ display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap" }}>
            {["Lit", "Fauteuil", "Salle de bain"].map((t) => (
              <span key={t} className="je-visual-pill">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const BENEFITS = [
  { icon: <ShieldIcon />, title: "Sécurise le geste", desc: "Prises renforcées, points d'appui répartis, anti-glissement." },
  { icon: <LeafIcon />, title: "Respecte la personne", desc: "Tissu doux, port digne, vêtements gardés pendant le transfert." },
  { icon: <HeartIcon />, title: "Préserve votre dos", desc: "Plus de flexion du dos pour porter, plus de charge sur les épaules et les bras." },
  { icon: <UsersIcon />, title: "Maintient l'autonomie", desc: "Votre proche peut participer activement au mouvement." },
];

function Benefits() {
  return (
    <section className="c-section-pad-lg je-benefits">
      <div className="c-container">
        <div className="c-reveal" style={{ maxWidth: "640px", marginBottom: "56px" }}>
          <p className="c-eyebrow"><span className="c-dot" />Pourquoi COALA ?</p>
          <h2 className="c-h1" style={{ marginTop: 16 }}>
            Une solution pensée<br />pour les <em>aidants familiaux</em>.
          </h2>
        </div>
        <div className="je-benefits-grid je-benefits-grid--2">
          {BENEFITS.map((b, i) => (
            <article key={b.title} className="je-benefit-card c-reveal" style={{ transitionDelay: `${(i % 2) * 80}ms` }}>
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

const STEPS = [
  { title: "Enfiler", desc: "Vous portez COALA comme une blouse classique. Mise en place rapide, en quelques secondes." },
  // TODO-EN: confirm grip zones (shoulders, waist, hips) and posture wording with Connect Link.
  { title: "Saisir les zones de prise", desc: "Votre proche saisit les poignées renforcées (épaules, taille, hanches). Vous restez en position basse, dos droit." },
  { title: "Transférer", desc: "Guidez le mouvement sans forcer. Lit, fauteuil, sortie de salle de bain : le geste est fluide." },
];

function Steps() {
  return (
    <section className="c-section-pad je-technique">
      <div className="c-container">
        <div className="je-technique-grid">
          <div className="c-reveal">
            <p className="c-eyebrow"><span className="c-dot" />Comment ça marche ?</p>
            <h2 className="c-h1" style={{ marginTop: 16 }}>
              Trois gestes simples<br />pour un transfert <em>en sécurité</em>.
            </h2>
            <ol className="je-steps-list">
              {STEPS.map((s, i) => (
                <li key={s.title} className="je-step">
                  <span className="je-step-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="je-step-text"><strong style={{ color: "var(--ink)", fontWeight: 500 }}>{s.title}.</strong> {s.desc}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="c-reveal je-technique-note" style={{ transitionDelay: "120ms" }}>
            <div className="je-technique-note-inner">
              <p className="je-technique-note-eyebrow">Ce que COALA change</p>
              <ul className="je-steps-list" style={{ marginTop: 0 }}>
                {[
                  ["Le dos", "Plus de flexion du dos pour porter."],
                  ["Les bras", "Plus de charge sur les épaules et les bras."],
                  ["À deux", "Votre proche participe : on ne le porte plus, on l'accompagne."],
                ].map(([k, v]) => (
                  <li key={k} className="je-step">
                    <span className="je-step-num">{k}</span>
                    <span className="je-step-text">{v}</span>
                  </li>
                ))}
              </ul>
              <Link page="howItWorks" className="c-btn c-btn--ghost" style={{ marginTop: "24px" }}>
                Voir le mode d'emploi en 7 étapes <ArrowIcon className="c-arr" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const SPECS = [
  "Polyester technique 215 g/m²",
  "4 zones de prise renforcées",
  "Tailles XS à 4XL",
  "Lavable à 40°C · séchage délicat",
  "Innovation française brevetée",
];
// TODO-EN: "Livraison France offerte" removed; restore once international shipping terms are set on Shopify.
const COMMITMENTS = [
  "Retour sous 14 jours, produit non porté",
  "Support client humain",
  "Tutoriels vidéo inclus",
];

function Product() {
  return (
    <section className="c-section-pad-lg je-benefits">
      <div className="c-container">
        <div className="c-reveal" style={{ maxWidth: "640px", marginBottom: "56px" }}>
          <p className="c-eyebrow"><span className="c-dot" />Le produit</p>
          <h2 className="c-h1" style={{ marginTop: 16 }}>
            Une blouse simple,<br /><em>solide</em> et lavable.
          </h2>
        </div>
        <div className="je-fam-product-grid">
          {[
            { title: "Spécifications", items: SPECS },
            { title: "Engagements", items: COMMITMENTS },
          ].map((col, i) => (
            <article key={col.title} className="je-benefit-card c-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <h3 className="c-h3 je-benefit-title">{col.title}</h3>
              <ul className="je-fam-list">
                {col.items.map((item) => (
                  <li key={item}><span className="je-benefit-icon" style={{ margin: 0 }}><CheckIcon /></span>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQ_ITEMS = [
  {
    q: "COALA convient-elle à mon proche ?",
    a: "COALA est adaptée à toute personne nécessitant une aide au transfert, du XS au 4XL, valide ou semi-valide. Pour les pathologies spécifiques (escarres avancées, post-opératoire récent), demandez l'avis de l'équipe soignante.",
  },
  {
    q: "Combien de temps dure une blouse ?",
    a: "En usage domestique (1-2 transferts/jour) : 4-6 ans. En usage professionnel (10-15 transferts/jour) : 18-24 mois. Le tissu supporte le lavage en machine à 40°C avec séchage délicat.",
  },
  {
    q: "Puis-je essayer avant d'acheter ?",
    a: "Nous ne proposons pas de prêt gracieux. Le produit peut être retourné sous 14 jours s'il n'a pas été porté et reste en état neuf, après contrôle du retour.",
  },
];

function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const toggle = (i: number) => setOpenIdx((prev) => (prev === i ? null : i));

  return (
    <section className="c-section-pad-lg je-faq" id="faq">
      <div className="c-container">
        <div className="je-faq-grid">
          <div className="c-reveal je-faq-header">
            <p className="c-eyebrow"><span className="c-dot" />Questions des aidants</p>
            <h2 className="c-h1" style={{ marginTop: 16 }}>
              Ce que nous demandent<br />les <em>familles</em>.
            </h2>
            <Link page="faq" className="c-btn c-btn--ghost" style={{ marginTop: "24px" }}>
              Voir toutes les questions <ArrowIcon className="c-arr" />
            </Link>
          </div>
          <div className="je-faq-list c-reveal" style={{ transitionDelay: "100ms" }}>
            {FAQ_ITEMS.map((item, i) => {
              const isOpen = openIdx === i;
              const btnId = `ja-faq-btn-${i}`;
              const panelId = `ja-faq-panel-${i}`;
              return (
                <div key={item.q} className="fq-item">
                  <button id={btnId} className="fq-item-btn" aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggle(i)}>
                    <span>{item.q}</span>
                    <span className={`fq-item-icon${isOpen ? " fq-item-icon--open" : ""}`}>
                      {isOpen ? <MinusIcon /> : <PlusIcon />}
                    </span>
                  </button>
                  <div id={panelId} role="region" aria-labelledby={btnId} className={`fq-item-answer${isOpen ? " fq-item-answer--open" : ""}`}>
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

function FinalCta() {
  return (
    <section className="je-final-cta">
      <div className="c-container">
        <div className="je-final-cta-inner c-reveal">
          <p className="c-eyebrow je-final-cta-eyebrow"><span className="c-dot" />Prêt à essayer COALA ?</p>
          <h2 className="c-h1 je-final-cta-title">
            Accompagnez votre proche,<br /><em>préservez votre dos</em>.
          </h2>
          <p className="je-final-cta-sub">
            Retour possible sous 14 jours si le produit n'a pas été porté · Besoin de conseil ? contact@connectlink.fr
          </p>
          <div className="je-final-cta-btns">
            <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="c-btn c-btn--accent c-btn--lg">
              <CartIcon /> Commander la blouse
            </a>
            <Link page="contact" className="c-btn je-btn-outline c-btn--lg">
              Nous écrire
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function CrossLink() {
  const items = [
    { eyebrow: "Le produit", title: "Fiche technique COALA", page: "product" as const },
    { eyebrow: "Guide", title: "Mode d'emploi en 7 étapes", page: "howItWorks" as const },
    { eyebrow: "Questions", title: "FAQ complète", page: "faq" as const },
  ];
  return (
    <section className="fp-crosslink">
      <div className="fp-crosslink-grid">
        {items.map((item, i) => (
          <Link key={item.page} page={item.page} className="fp-crosslink-card c-reveal" style={{ transitionDelay: `${i * 60}ms` }}>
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

export default function JAideUnProche() {
  useReveal();

  return (
    <div className="coala-page">
      <Seo page="family" />
      <NavBar />
      <main>
        <Hero />
        <Benefits />
        <Steps />
        <Product />
        <Faq />
        <FinalCta />
        <CrossLink />
      </main>
      <Footer />
    </div>
  );
}
