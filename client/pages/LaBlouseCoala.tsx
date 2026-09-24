import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

/* ── Icons ── */
const CartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 4h2l2.5 12.5a2 2 0 0 0 2 1.5h7.5a2 2 0 0 0 2-1.6L21 8H6" />
    <circle cx="9" cy="21" r="1.4" /><circle cx="18" cy="21" r="1.4" />
  </svg>
);

const ArrowIcon = ({ className = "" }: { className?: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12.5l5 5L20 6" />
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const MinusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M5 12h14" />
  </svg>
);

const QuoteIcon = () => (
  <svg width="32" height="24" viewBox="0 0 32 24" fill="currentColor" aria-hidden="true">
    <path d="M0 24V13C0 5.8 4.5 1 11 0v4C8 5 6 7.5 6 11h5v13H0zm17 0V13c0-7.2 4.5-12 11-13v4c-3 1-5 3.5-5 7h5v13H17z" />
  </svg>
);

const SHOP_IMG = "https://cdn.shopify.com/s/files/1/0928/2342/1309/files";

/* ── Product image ── */
function ProductImg({
  src,
  alt,
  ratio = "4 / 5",
  width = 900,
  fit = "cover",
}: { src: string; alt: string; ratio?: string; width?: number; fit?: "cover" | "contain" }) {
  return (
    <div style={{
      aspectRatio: ratio,
      width: "100%",
      borderRadius: "var(--r-lg)",
      overflow: "hidden",
      background: "#FBF7EE",
    }}>
      <img
        src={`${src}&width=${width}`}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ display: "block", width: "100%", height: "100%", objectFit: fit, objectPosition: "center" }}
      />
    </div>
  );
}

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
const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Blouse COALA — aide au transfert",
  description: "Blouse de transfert réutilisable avec quatre zones de prise renforcées. Tissu technique lavable en machine à 40°C. Tailles XS à 4XL. Innovation française brevetée, par Connect Link.",
  brand: { "@type": "Brand", name: "Connect Link" },
  manufacturer: {
    "@type": "Organization",
    name: "Connect Link",
    url: "https://blousecoala.fr",
    address: { "@type": "PostalAddress", streetAddress: "70 rue du Docteur Yersin", addressLocality: "Loos", postalCode: "59120", addressCountry: "FR" },
  },
  offers: {
    "@type": "AggregateOffer",
    url: "https://shop.connectlink.fr",
    priceCurrency: "EUR",
    lowPrice: "129",
    highPrice: "199",
    offerCount: 3,
    availability: "https://schema.org/InStock",
    eligibleRegion: "FR",
  },
};

/* ============================================================
   ProductBuy — gallery + purchase panel
   ============================================================ */
function ProductBuy() {
  const views = [
    {
      label: "Blouse COALA vue de face, quatre zones de prise déployées",
      src: `${SHOP_IMG}/Coala4poignees.png?v=1769697464`,
    },
    {
      label: "Blouse COALA vue de trois quarts, quatre zones de prise déployées",
      src: `${SHOP_IMG}/Coala4poignees3_4.png?v=1770111585`,
    },
    {
      label: "Blouse COALA poignées rentrées, vue de face",
      src: `${SHOP_IMG}/Coalasanspoignee.png?v=1769697464`,
    },
    {
      label: "Structure exosquelette interne de la blouse COALA",
      src: `${SHOP_IMG}/COALAouverteharnais.png?v=1770111585`,
    },
    {
      label: "Blouse COALA portée par une soignante, zones de prise déployées",
      src: `${SHOP_IMG}/EgerieCoalaHome.png?v=1767281893`,
    },
    {
      label: "Blouse COALA portée poignées rentrées, aspect d'une blouse classique",
      src: `${SHOP_IMG}/EgerieHomesanspoignee.png?v=1767281893`,
    },
    {
      label: "Macro d'une zone de prise à l'épaule",
      src: `${SHOP_IMG}/ChatGPT_Image_26_dec._2025_19_00_17.png?v=1770111585`,
    },
    {
      label: "Soignante accompagnant un patient avec la blouse COALA",
      src: `${SHOP_IMG}/ChatGPT_Image_5_dec._2025_10_53_22_c6c4330d-01e7-4274-9293-d4bb24e11d1b.png?v=1770111585`,
    },
  ];
  const [active, setActive] = useState(0);
  const sizes = ["XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL"];
  const [size, setSize] = useState("M");

  return (
    <section className="c-section-pad fp-buy" id="acheter">
      <div className="c-container">
        <div className="fp-buy-grid">
          {/* Gallery */}
          <div className="fp-gallery c-reveal">
            <div style={{ position: "relative" }}>
              <ProductImg src={views[active].src} alt={views[active].label} ratio="4 / 5" width={1100} />
              <div className="fp-gallery-id">
                COALA · réf. CL-B137-BLANC-{size}
              </div>
            </div>
            <div className="fp-thumbs" role="group" aria-label="Vues du produit">
              {views.map((v, i) => (
                <button
                  key={i}
                  className={`fp-thumb${i === active ? " fp-thumb--active" : ""}`}
                  onClick={() => setActive(i)}
                  aria-label={v.label}
                  aria-pressed={i === active}
                >
                  <ProductImg src={v.src} alt="" ratio="1 / 1" width={260} />
                </button>
              ))}
            </div>
          </div>

          {/* Info panel */}
          <div className="fp-info c-reveal" style={{ transitionDelay: "120ms" }}>
            <p className="c-eyebrow"><span className="c-dot" />Blouse de transfert</p>
            <h1 className="c-h1" style={{ marginTop: 14 }}>La blouse <em>COALA</em></h1>
            <p className="c-lede" style={{ marginTop: 20 }}>
              Une blouse textile pensée pour le transfert. Quatre zones de prise renforcées et une structure exosquelette qui protège l'aidant.{" "}
              COALA ne se voit pas, ne se sent pas mais vous protège lorsque vous en avez besoin.
            </p>

            <div className="fp-price">
              <span className="fp-price-amount">dès 129 €</span>
              <span className="fp-price-meta">TTC · livraison France offerte dès 200€ de commande</span>
            </div>

            <div className="fp-selectors">
              {/* Size */}
              <div className="fp-selector-row">
                <div className="fp-selector-label">
                  <span>Taille</span>
                  <a href="#guide" className="fp-selector-help">Guide des tailles ↗</a>
                </div>
                <div className="fp-size-grid" role="group" aria-label="Choisir une taille">
                  {sizes.map((s) => (
                    <button
                      key={s}
                      className={`fp-size-btn${s === size ? " fp-size-btn--active" : ""}`}
                      onClick={() => setSize(s)}
                      aria-pressed={s === size}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div className="fp-selector-row">
                <div className="fp-selector-label">
                  <span>Coloris · Blanc</span>
                </div>
                <p className="fp-color-note">
                  COALA est actuellement disponible en blanc uniquement.
                </p>
              </div>
            </div>

            <div className="fp-ctas">
              <a
                href="https://shop.connectlink.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="c-btn c-btn--primary c-btn--lg fp-cta-primary"
              >
                <CartIcon /> Commander sur la boutique
              </a>
              <Link to="/devis" className="c-btn c-btn--secondary c-btn--lg">
                Devis pour un établissement
              </Link>
            </div>

            <ul className="fp-reassurance" aria-label="Engagements">
              <li><CheckIcon /> Livraison 48-72h · France métropolitaine</li>
              <li><CheckIcon /> Retour gratuit sous 14 jours</li>
              <li><CheckIcon /> Innovation française brevetée</li>
              <li><CheckIcon /> Lavable en machine à 40°C</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FeatureGrid — 4 technical innovations
   ============================================================ */
function FeatureGrid() {
  const features = [
    {
      tag: "01 · Action à 4 mains",
      title: "Un geste collaboratif — la personne s'accroche",
      body: "COALA est portée par l'aidant, la personne saisit les poignées. L'aidant guide la manœuvre grâce à son poids de corps sans porter : le geste devient collaboratif. Quatre zones de prise, des poignées positionnées aux épaules, flancs et bassin.",
      src: `${SHOP_IMG}/Coala4poignees.png?v=1769697464`,
      label: "Les quatre zones de prise renforcées de la blouse COALA",
      fit: "contain" as const,
    },
    {
      tag: "02 · Vêtement de travail",
      title: "Poids total +200 g — zéro temps d'installation",
      body: "COALA s'enfile comme une blouse ordinaire, en quelques secondes. Lors des manutentions, plus de contrainte sur les épaules et les lombaires, pas de fixation mécanique, pas de formation longue. Disponible immédiatement, partout.",
      src: `${SHOP_IMG}/Coalasanspoignee.png?v=1769697464`,
      label: "Blouse COALA poignées rentrées, identique à une blouse classique",
      fit: "contain" as const,
    },
    {
      tag: "03 · Contention désactivable",
      title: "Relâchement en 5 secondes",
      body: "Une fois les transferts réalisés, l'aidant relâche les zones de contention et replace les prises instantanément. Aucune contention une fois relâchée, COALA est imperceptible pour l'utilisateur comme pour le regard des autres.",
      src: `${SHOP_IMG}/COALAouverteharnais.png?v=1770111585`,
      label: "Harnais interne de la blouse COALA, relâchable en cinq secondes",
      fit: "contain" as const,
    },
    {
      tag: "04 · Assistance globale",
      title: "Assiste l'opérateur sans remplacer le soignant",
      body: "COALA accompagne le geste de l'aidant sans modifier sa posture de soignant. Tissu polyester technique 215 g/m², lavable 40°C, tailles XS à 4XL.",
      src: `${SHOP_IMG}/Transfert_-_mise_au_dehambulateur_sans_prise.png?v=1770111585`,
      label: "Soignante accompagnant une personne âgée vers son déambulateur avec COALA",
      fit: "cover" as const,
    },
  ];

  return (
    <section className="c-section-pad-lg fp-features" id="features">
      <div className="c-container">
        <div className="c-reveal" style={{ maxWidth: "760px" }}>
          <p className="c-eyebrow"><span className="c-dot" />Conçue par des aidants, pour des aidants</p>
          <h2 className="c-h1" style={{ marginTop: 18, maxWidth: "22ch" }}>
            Quatre choix techniques,<br />une seule <em>intention</em>.
          </h2>
        </div>

        <div className="fp-features-grid">
          {features.map((f, i) => (
            <article key={i} className="fp-feat c-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <ProductImg src={f.src} alt={f.label} ratio="4 / 5" width={800} fit={f.fit} />
              <div>
                <p className="fp-feat-tag">{f.tag}</p>
                <h3 className="c-h3 fp-feat-title">{f.title}</h3>
                <p className="fp-feat-text">{f.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   ProductRange — les 3 modèles de la gamme
   ============================================================ */
const RANGE = [
  {
    name: "COALA Home",
    audience: "Aidants familiaux",
    price: "129 €",
    href: "https://shop.connectlink.fr/products/coala-home",
    img: `${SHOP_IMG}/EgerieCoalaHome.png?v=1767281893`,
    harness: "1 mm",
    fabric: "50 % coton · 50 % polyester",
    support: "Mode d'emploi inclus",
    featured: false,
  },
  {
    name: "COALA Home+",
    audience: "Soignants et aidants réguliers",
    price: "149 €",
    href: "https://shop.connectlink.fr/products/coala-home-plus",
    img: `${SHOP_IMG}/EgerieHomePlus.png?v=1767281100`,
    harness: "1 mm doublé coton",
    fabric: "50 % coton · 50 % polyester",
    support: "Mode d'emploi inclus",
    featured: true,
  },
  {
    name: "COALA Pro",
    audience: "Professionnels du soin",
    price: "199 €",
    href: "https://shop.connectlink.fr/products/coala-pro",
    img: `${SHOP_IMG}/EgerieCOALAPro.png?v=1769699275`,
    harness: "2 mm doublé CoolTex®",
    fabric: "Textile technique CoolTex®",
    support: "Formation et accompagnement",
    featured: false,
  },
];

function ProductRange() {
  return (
    <section className="c-section-pad-lg" id="gamme">
      <div className="c-container">
        <div className="c-reveal" style={{ maxWidth: "760px" }}>
          <p className="c-eyebrow"><span className="c-dot" />La gamme</p>
          <h2 className="c-h1" style={{ marginTop: 18 }}>
            Trois modèles, un même <em>geste</em>.
          </h2>
          <p className="c-lede" style={{ marginTop: 24 }}>
            Le harnais et le textile évoluent selon l'intensité d'usage. Toutes les tailles
            vont de XS à 4XL (34 à 64), avec lavage machine à 40 °C et compatibilité R.47 HAS.
          </p>
        </div>

        <div className="fp-range-grid">
          {RANGE.map((p, i) => (
            <article
              key={p.name}
              className={`fp-range-card c-reveal${p.featured ? " fp-range-card--featured" : ""}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {p.featured && <span className="fp-range-badge">Le plus choisi</span>}
              <div className="fp-range-media">
                <img
                  src={`${p.img}&width=600`}
                  alt={`Blouse ${p.name} portée`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="fp-range-name">{p.name}</h3>
              <p className="fp-range-for">{p.audience}</p>
              <p className="fp-range-price">{p.price}<span>TTC</span></p>

              <dl className="fp-range-specs">
                <div>
                  <dt>Harnais</dt>
                  <dd>{p.harness}</dd>
                </div>
                <div>
                  <dt>Textile</dt>
                  <dd>{p.fabric}</dd>
                </div>
                <div>
                  <dt>Accompagnement</dt>
                  <dd>{p.support}</dd>
                </div>
              </dl>

              <div className="fp-range-cta">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`c-btn ${p.featured ? "c-btn--primary" : "c-btn--secondary"}`}
                >
                  <CartIcon /> Commander
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="fp-range-note">
          Le harnais pèse environ 200 g et se déploie en une dizaine de secondes. Pour une
          structure, <Link to="/devis">demandez un devis</Link> plutôt qu'une commande unitaire.
        </p>
      </div>
    </section>
  );
}

/* ============================================================
   ProductGo — COALA Go, le gilet pour les métiers de l'urgence
   ============================================================ */
const GO_LOGO = "https://cdn.builder.io/api/v1/image/assets%2F33a0e32dc3d5463190cd2187a5e32ffb%2Fce324a35cc08493baa2052394d73787d?format=webp&width=480";
const GO_PHOTO = "https://cdn.builder.io/api/v1/image/assets%2F33a0e32dc3d5463190cd2187a5e32ffb%2F1823418be48b425d9d9a58c3de412db6?format=webp&width=900";

const GO_BENEFITS = [
  { titre: "Réduit les efforts sur le dos", detail: "Le système COALA transfère les forces des épaules vers le bassin et le bas du dos." },
  { titre: "Limite les risques de TMS", detail: "Poignées de préhension externes pour une meilleure prise en main et moins de tension." },
  { titre: "Soutien et sécurité", detail: "Système intégré, discret et toujours disponible sous le gilet." },
  { titre: "Confort au quotidien", detail: "Coupe ergonomique, zones respirantes et doublure mesh pour accompagner tous vos mouvements." },
];

const GO_SPECS = [
  { label: "Système COALA", value: "Harnais interne dissimulé · poignées de préhension réintégrables" },
  { label: "Visibilité", value: "Bandes rétro-réfléchissantes · 360°" },
  { label: "Poches", value: "Poitrine zippées · grandes poches basses zippées" },
  { label: "Matières", value: "100 % polyester résistant et déperlant · doublure mesh respirante" },
  { label: "Coloris", value: "Bleu marine" },
  { label: "Tailles", value: "XS à 4XL · coupe droite unisexe" },
  { label: "Entretien", value: "Lavable en machine à 60 °C" },
];

const GO_USAGES = [
  "Manutention de patients",
  "Brancardages",
  "Relevages et transferts",
  "Secours à domicile",
  "Situations d'urgence",
];

function ProductGo() {
  return (
    <section className="c-section-pad-lg fp-go" id="coala-go">
      <div className="c-container">
        <div className="fp-go-card c-reveal">
          <div className="fp-go-top">
            <div className="fp-go-intro">
              <div className="fp-go-head">
                <div>
                  <span className="fp-go-badge">Bientôt disponible</span>
                  {GO_LOGO ? (
                    <img className="fp-go-logo" src={GO_LOGO} alt="COALA Go" />
                  ) : (
                    <h2 className="c-h1 fp-go-title">COALA <em>Go</em></h2>
                  )}
                  <p className="fp-go-sub">Le gilet qui protège votre santé pour mieux protéger les autres.</p>
                </div>
                <div className="fp-go-price">
                  <span className="fp-go-price-value">Tarif sur demande</span>
                  <Link to="/devis" className="c-btn c-btn--accent">
                    Demander le tarif <ArrowIcon className="c-arr" />
                  </Link>
                </div>
              </div>

              <p className="fp-go-lede">
                Développé avec et pour les ambulanciers, COALA Go intègre le système COALA dans un gilet
                haute visibilité : un harnais interne et des poignées de préhension externes qui réduisent
                la charge sur le dos et limitent les risques de blessures.
              </p>
            </div>

            <div className="fp-go-media">
              {GO_PHOTO ? (
                <img src={GO_PHOTO} alt="Ambulancier portant le gilet COALA Go" loading="lazy" decoding="async" />
              ) : (
                <span className="fp-go-media-empty">Visuel COALA Go à venir</span>
              )}
            </div>
          </div>

          <div className="fp-go-grid">
            {GO_BENEFITS.map((b) => (
              <div key={b.titre} className="fp-go-benefit">
                <strong>{b.titre}</strong>
                <p>{b.detail}</p>
              </div>
            ))}
          </div>

          <div className="fp-go-bottom">
            <dl className="fp-go-specs">
              {GO_SPECS.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="fp-go-usages">
              <p className="fp-go-usages-title">Pour toutes vos interventions</p>
              <ul>
                {GO_USAGES.map((u) => (
                  <li key={u}><CheckIcon /> {u}</li>
                ))}
              </ul>
              <p className="fp-go-note">
                COALA Go n'est pas encore en vente en ligne. Contactez-nous pour être informé de sa
                disponibilité et recevoir une proposition adaptée à votre service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CompareTable — COALA vs alternatives
   ============================================================ */
function CompareTable() {
  const rows = [
    {
      label: "Geste de transfert",
      coala: "La personne aidée participe activement, l'aidant manœuvre le transfert à l'aide de son poids de corps, le dos droit gainé et sans efforts des épaules et des bras.",
      machine: "Flexion du dos et des bras lors de la mise en place des sangles.\nAucun geste de manutention.",
      blouse: "Transfert manuel sans assistance.\nPort de charge en flexion du dos et en traction des membres supérieurs.",
    },
    {
      label: "Préservation de la dignité",
      coala: "Participation active de la personne aidée au bénéfice de la santé de l'aidant.\nRééquilibrage de la relation aidant-aidé.\nContact visuel conservé.",
      machine: "Assistance totale de la machine dans le transfert.\nAbsence de contact humain.\nPerception difficile de la dépendance à une machine.",
      blouse: "Contact humain à risque pour le soignant.\nAbsence de contact visuel.",
    },
    {
      label: "Engagement du dos, des épaules et des bras",
      coala: "Plus de flexion du dos ni d'efforts actifs des membres supérieurs.\nDos droit en gainage et mains libres.",
      machine: "Absence de mouvements en force.\nEngagement et dégagement des sangles, manœuvre de la machine.",
      blouse: "Mouvements de manutention, efforts et contraintes responsables de lombalgies et de TMS des épaules et des bras.",
    },
    {
      label: "Temps de transfert",
      coala: "35 secondes pour un levé et mise au fauteuil",
      machine: "3 minutes 40 secondes pour un levé et mise au fauteuil",
      blouse: "25 secondes pour un levé et mise au fauteuil",
    },
    {
      label: "Conception",
      coala: "Innovation française brevetée",
      machine: "Conception et production mondialisée",
      blouse: "Production mondialisée",
    },
    {
      label: "Coût sur 3 ans (5 aidants)",
      coala: "~1650 € · une fois",
      machine: "~10 000 €",
      blouse: "~640 € · consommables",
    },
  ];

  const lines = (value: string) =>
    value.split("\n").map((line, i) => (
      <span key={i} className="fp-compare-line">{line}</span>
    ));

  return (
    <section className="c-section-pad-lg" id="comparatif">
      <div className="c-container">
        <div className="c-reveal" style={{ maxWidth: "760px" }}>
          <p className="c-eyebrow"><span className="c-dot" />Pourquoi pas une machine ou une blouse classique ?</p>
          <h2 className="c-h1" style={{ marginTop: 18 }}>
            Le geste de transfert<br />mérite son <em>outil dédié</em>.
          </h2>
          <p className="c-lede" style={{ marginTop: 24 }}>
            On a comparé COALA aux deux pratiques les plus répandues sur le terrain. Voilà ce que ça donne en usage réel.
          </p>
        </div>

        <div className="fp-compare-table c-reveal" style={{ marginTop: 48 }}>
          <div className="fp-compare-row fp-compare-head" role="row">
            <div className="fp-compare-cell fp-compare-cell--label" role="columnheader" />
            <div className="fp-compare-cell fp-compare-cell--coala" role="columnheader">
              <div className="fp-compare-brand fp-compare-brand--accent">COALA</div>
              <div className="fp-compare-sub">Blouse de transfert</div>
            </div>
            <div className="fp-compare-cell" role="columnheader">
              <div className="fp-compare-brand">Machine de transfert</div>
              <div className="fp-compare-sub">Assistance mécanique</div>
            </div>
            <div className="fp-compare-cell" role="columnheader">
              <div className="fp-compare-brand">Blouse classique</div>
              <div className="fp-compare-sub">Médicale ou tissu</div>
            </div>
          </div>
          {rows.map((row, i) => (
            <div key={i} className="fp-compare-row" role="row">
              <div className="fp-compare-cell fp-compare-cell--label" role="rowheader">{row.label}</div>
              <div className="fp-compare-cell fp-compare-cell--coala" role="cell">{lines(row.coala)}</div>
              <div className="fp-compare-cell" role="cell">{lines(row.machine)}</div>
              <div className="fp-compare-cell" role="cell">{lines(row.blouse)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   TechSpecs — specs list + size guide
   ============================================================ */
function TechSpecs() {
  const specs = [
    { label: "Composition", value: "Polyester technique 215 g/m² · doublure renforcée" },
    { label: "Tailles disponibles", value: "XS · S · M · L · XL · XXL · 3XL · 4XL (34 à 64)" },
    { label: "Coloris", value: "Blanc" },
    { label: "Lavage", value: "Machine 40°C · séchage délicat" },
    { label: "Conception", value: "Innovation française brevetée · Connect Link" },
  ];

  const sizeRows = {
    femme: [
      { size: "XS",  point: "0", confection: "34/36", poitrine: "80–84 cm",   tour: "60–64 cm" },
      { size: "S",   point: "1", confection: "38/40", poitrine: "88–92 cm",   tour: "68–72 cm" },
      { size: "M",   point: "2", confection: "42/44", poitrine: "96–100 cm",  tour: "76–80 cm" },
      { size: "L",   point: "3", confection: "46/48", poitrine: "104–108 cm", tour: "84–88 cm" },
      { size: "XL",  point: "4", confection: "50/52", poitrine: "112–116 cm", tour: "92–96 cm" },
      { size: "XXL", point: "5", confection: "54/56", poitrine: "120–124 cm", tour: "100–104 cm" },
      { size: "3XL", point: "6", confection: "58/60", poitrine: "128–132 cm", tour: "108–112 cm" },
      { size: "4XL", point: "7", confection: "62/64", poitrine: "136–140 cm", tour: "116–120 cm" },
    ],
    homme: [
      { size: "XS",  point: "0", confection: "34/36", poitrine: "70–80 cm",   tour: "68–72 cm" },
      { size: "S",   point: "1", confection: "38/40", poitrine: "84–88 cm",   tour: "76–80 cm" },
      { size: "M",   point: "2", confection: "42/44", poitrine: "92–96 cm",   tour: "84–88 cm" },
      { size: "L",   point: "3", confection: "46/48", poitrine: "100–104 cm", tour: "92–96 cm" },
      { size: "XL",  point: "4", confection: "50/52", poitrine: "108–112 cm", tour: "100–104 cm" },
      { size: "XXL", point: "5", confection: "54/56", poitrine: "116–120 cm", tour: "108–112 cm" },
      { size: "3XL", point: "6", confection: "58/60", poitrine: "124–128 cm", tour: "116–120 cm" },
      { size: "4XL", point: "7", confection: "62/64", poitrine: "132–136 cm", tour: "124–128 cm" },
    ],
  };
  const [morpho, setMorpho] = useState<"femme" | "homme">("femme");

  return (
    <section className="c-section-pad-lg fp-specs-section" id="specs">
      <div className="c-container">
        <div className="fp-specs-grid">
          <div className="c-reveal">
            <p className="c-eyebrow"><span className="c-dot" />Spécifications techniques</p>
            <h2 className="c-h2" style={{ marginTop: 14 }}>Tout, sans superflu.</h2>
            <dl className="fp-specs-list">
              {specs.map((s, i) => (
                <div key={i} className="fp-specs-item">
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
            <a href="#" className="c-btn c-btn--ghost" style={{ marginTop: 24 }}>
              Télécharger la fiche technique (PDF) <ArrowIcon className="c-arr" />
            </a>
          </div>

          <div className="c-reveal" id="guide" style={{ transitionDelay: "120ms" }}>
            <p className="c-eyebrow"><span className="c-dot" />Guide des tailles</p>
            <h2 className="c-h2" style={{ marginTop: 14 }}>Choisir la bonne taille.</h2>
            <p className="fp-size-intro">
              COALA est portée par <em>l'aidant ou le soignant</em> : mesurez la personne qui
              portera la blouse. En cas de doute entre deux tailles, préférez la plus grande.
            </p>
            <div className="fp-size-toggle" role="group" aria-label="Barème des tailles">
              {(["femme", "homme"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`fp-size-toggle-btn${morpho === m ? " is-active" : ""}`}
                  aria-pressed={morpho === m}
                  onClick={() => setMorpho(m)}
                >
                  {m === "femme" ? "Femme" : "Homme"}
                </button>
              ))}
            </div>
            <div className="fp-size-table" style={{ marginTop: 20 }} role="table" aria-label={`Barème des tailles COALA — ${morpho}`}>
              <div className="fp-size-thead" role="row">
                <div role="columnheader">Taille</div>
                <div role="columnheader">Confection</div>
                <div role="columnheader">Tour de poitrine</div>
                <div className="fp-size-col-hide" role="columnheader">Tour de taille</div>
              </div>
              {sizeRows[morpho].map((r) => (
                <div key={r.size} className="fp-size-row" role="row">
                  <div role="cell">
                    <span className="fp-size-tag">{r.size}</span>
                    <span className="fp-size-point">Point {r.point}</span>
                  </div>
                  <div role="cell">{r.confection}</div>
                  <div role="cell">{r.poitrine}</div>
                  <div className="fp-size-col-hide" role="cell">{r.tour}</div>
                </div>
              ))}
            </div>
            <p className="fp-size-note">Mesures au corps, en centimètres.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PullQuote — testimonial
   ============================================================ */
function PullQuote() {
  return (
    <section className="fp-pull c-section-pad">
      <div className="c-container">
        <figure className="fp-pull-figure c-reveal">
          <QuoteIcon />
          <blockquote className="fp-pull-text">
            Je m'occupe de mon mari depuis quatre ans. La première fois que j'ai utilisé COALA pour
            le transfert lit-fauteuil, j'ai compris que je n'avais pas besoin de devenir kiné. Juste
            d'un outil pensé pour mon corps à moi.
          </blockquote>
          <figcaption>
            <div className="fp-pull-name">Hélène, 67 ans</div>
            <div className="fp-pull-role">Aidante familiale · Nantes</div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ============================================================
   ProductFAQ — 5 accordion items
   ============================================================ */
function ProductFAQ() {
  const items = [
    {
      q: "COALA convient-elle à mon proche ?",
      a: "COALA est adaptée à toute personne nécessitant une aide au transfert, du XS au 4XL, valide ou semi-valide. Pour les pathologies spécifiques (escarres avancées, post-opératoire récent), demandez l'avis de l'équipe soignante.",
    },
    {
      q: "Combien de temps dure une blouse ?",
      a: "En usage domestique (1-2 transferts/jour) : 4-6 ans. En usage professionnel (10-15 transferts/jour) : 18-24 mois. Le tissu supporte le lavage en machine à 40°C avec séchage délicat.",
    },
    {
      q: "Est-ce remboursé par la sécu ou la mutuelle ?",
      a: "COALA n'est pas un dispositif médical inscrit à la LPP. En revanche, plusieurs aides existent : APA, PCH, crédit d'impôt aidants. Voir notre page FAQ pour le détail.",
    },
    {
      q: "Puis-je essayer avant d'acheter ?",
      a: "Pas de prêt gracieux, y compris pour les professionnels. Le produit peut être retourné sous 14 jours s'il n'a pas été porté et reste en état neuf, après contrôle du retour.",
    },
    {
      q: "Comment laver la blouse ?",
      a: "Machine 40°C, lessive standard, séchage délicat. Pas d'adoucissant (réduit la résistance des coutures). Pas de blanchiment au chlore.",
    },
  ];
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="c-section-pad-lg" id="faq">
      <div className="c-container">
        <div className="fp-faq-grid">
          <div className="fp-faq-header c-reveal">
            <p className="c-eyebrow"><span className="c-dot" />Questions sur la blouse</p>
            <h2 className="c-h1" style={{ marginTop: 18 }}>
              Cinq questions<br />qu'on nous pose<br />le <em>plus souvent</em>.
            </h2>
            <Link to="/faq" className="c-btn c-btn--ghost" style={{ marginTop: 24 }}>
              Voir toutes les questions <ArrowIcon className="c-arr" />
            </Link>
          </div>

          <div className="fp-faq-list c-reveal" style={{ transitionDelay: "120ms" }}>
            {items.map((item, i) => (
              <div key={i} className="fp-faq-item">
                <button
                  className="fp-faq-summary"
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  aria-expanded={openIdx === i}
                >
                  <span>{item.q}</span>
                  <span className={`fp-faq-icon${openIdx === i ? " fp-faq-icon--open" : ""}`}>
                    {openIdx === i ? <MinusIcon /> : <PlusIcon />}
                  </span>
                </button>
                {openIdx === i && (
                  <p className="fp-faq-answer">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CrossLink — navigation cards to other pages
   ============================================================ */
function CrossLink() {
  const items = [
    { eyebrow: "Étape suivante", title: "Comment ça marche, concrètement ?", to: "/comment-ca-marche" },
    { eyebrow: "Vous équipez une équipe ?", title: "Devis pour établissement", to: "/devis" },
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

/* ============================================================
   Page root
   ============================================================ */
export default function LaBlouseCoala() {
  useReveal();

  return (
    <div className="coala-page">
      <Helmet>
        <title>COALA — La blouse de transfert · Fiche produit</title>
        <meta name="description" content="Découvrez la blouse COALA en détail : quatre zones de prise renforcées, tissu technique, tailles XS à 4XL. Innovation française brevetée, par Connect Link." />
        <meta property="og:type" content="product" />
        <meta property="og:title" content="COALA — La blouse de transfert · Fiche produit" />
        <meta property="og:description" content="Quatre zones de prise renforcées, tissu technique, tailles XS à 4XL. Innovation française brevetée, par Connect Link." />
        <meta property="og:url" content="https://blousecoala.fr/la-blouse-coala" />
        <meta property="og:site_name" content="COALA" />
        {/* À remplacer par une image produit 1200×630 (blouse face + zones de prise) */}
        <meta property="og:image" content="https://shop.connectlink.fr/cdn/shop/files/Logo_COALA_carre.png?width=1200&height=630&crop=center" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="COALA — La blouse de transfert · Fiche produit" />
        <meta name="twitter:description" content="Quatre zones de prise renforcées, tissu technique, tailles XS à 4XL. Innovation française brevetée." />
        <meta name="twitter:image" content="https://shop.connectlink.fr/cdn/shop/files/Logo_COALA_carre.png?width=1200&height=630&crop=center" />
        <link rel="canonical" href="https://blousecoala.fr/la-blouse-coala" />
        <script type="application/ld+json">{JSON.stringify(productJsonLd)}</script>
      </Helmet>

      <NavBar />
      <main>
        <ProductBuy />
        <ProductRange />
        <ProductGo />
        <FeatureGrid />
        <CompareTable />
        <TechSpecs />
        <PullQuote />
        <ProductFAQ />
        <CrossLink />
      </main>
      <Footer />
    </div>
  );
}
