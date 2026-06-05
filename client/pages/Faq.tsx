import { useState, useMemo, useEffect, useRef, useId } from "react";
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

/* ── FAQ data ── */
const FAQ_DATA = [
  {
    id: "produit",
    label: "Le produit",
    desc: "Composition, durabilité, normes",
    items: [
      {
        q: "De quoi est faite la blouse COALA ?",
        a: "Polyester technique 240 g/m² avec doublure renforcée aux points de tension. Coutures triples sur les quatre zones de prise. Cordons d'ajustement en sangle technique recyclée.",
      },
      {
        q: "Combien de temps dure une blouse ?",
        a: "En usage domestique (1-2 transferts/jour) : 4-6 ans. En usage professionnel intensif (10-15 transferts/jour) : 18-24 mois. Le tissu résiste à 200+ cycles de lavage à 90°C avant remplacement.",
      },
      {
        q: "Quelles normes la blouse respecte-t-elle ?",
        a: "EN ISO 13688 (vêtements de protection · exigences générales), OEKO-TEX Standard 100 (innocuité textile). COALA n'est pas un dispositif médical au sens du règlement européen 2017/745 — c'est un textile technique.",
      },
      {
        q: "Y a-t-il une garantie ?",
        a: "24 mois sur les défauts de fabrication. Échange ou remboursement sans condition. La garantie ne couvre pas l'usure normale du tissu après 200 cycles.",
      },
    ],
  },
  {
    id: "usage",
    label: "Usage & geste",
    desc: "Pour qui, comment, à quelle fréquence",
    items: [
      {
        q: "COALA convient-elle à mon proche ?",
        a: "COALA est adaptée à toute personne nécessitant une aide au transfert, du XS au XXL, valide ou semi-valide. Pour les pathologies spécifiques (escarres avancées, post-opératoire récent), demandez l'avis de l'équipe soignante.",
      },
      {
        q: "Faut-il une formation pour l'utiliser ?",
        a: "Non, pas obligatoirement. Le geste est intuitif et 95% des aidants se débrouillent dès la première utilisation. Toutefois, on inclut un appel d'onboarding de 20 minutes avec une ergothérapeute pour vous accompagner.",
      },
      {
        q: "Combien de transferts par jour peut-on faire ?",
        a: "Il n'y a pas de limite côté blouse. Côté humain : sur 18 aidants suivis pendant 90 jours, la moyenne est de 8 transferts/jour avec COALA, sans douleur lombaire reportée.",
      },
      {
        q: "Peut-on l'utiliser sur un fauteuil roulant ?",
        a: "Oui. COALA fonctionne aussi bien pour les transferts lit-fauteuil, fauteuil-toilettes, fauteuil-voiture. Voir notre page « Comment ça marche » pour les 6 cas d'usage les plus fréquents.",
      },
      {
        q: "Faut-il être deux pour l'utiliser ?",
        a: "Un aidant unique suffit pour la majorité des transferts. Pour les personnes lourdes (>100 kg) ou les transferts sol-fauteuil, deux aidants sont recommandés.",
      },
    ],
  },
  {
    id: "achat",
    label: "Achat & livraison",
    desc: "Commande, délais, retours",
    items: [
      {
        q: "Comment commander ?",
        a: "Sur notre boutique en ligne shop.connectlink.fr (paiement CB, Apple Pay, virement). Ou directement avec notre équipe pour les commandes pros (hello@connectlink.fr).",
      },
      {
        q: "Quels sont les délais de livraison ?",
        a: "Livraison France métropolitaine en 48-72h ouvrées via Colissimo ou Chronopost. Belgique, Suisse et Luxembourg en 4-7 jours. Suivi par email.",
      },
      {
        q: "La livraison est-elle gratuite ?",
        a: "Oui, dès la première unité, partout en France métropolitaine. Frais de port à l'étranger calculés au moment du checkout.",
      },
      {
        q: "Puis-je retourner ma blouse ?",
        a: "Oui, retour gratuit sous 30 jours sans condition. La blouse vous est livrée scellée pour l'hygiène ; tant que le sceau n'est pas ouvert, échange ou remboursement immédiat.",
      },
      {
        q: "Puis-je essayer avant d'acheter ?",
        a: "Pour les particuliers : non, mais le retour gratuit fait office d'essai. Pour les pros : oui, un échantillon est envoyé gratuitement après devis.",
      },
    ],
  },
  {
    id: "financement",
    label: "Financement & subventions",
    desc: "APA, PCH, crédit d'impôt, mutuelle",
    items: [
      {
        q: "COALA est-elle remboursée par la sécurité sociale ?",
        a: "Non, car COALA n'est pas inscrite à la Liste des Produits et Prestations (LPP). En revanche, plusieurs aides existent ci-dessous.",
      },
      {
        q: "Puis-je utiliser l'APA pour financer COALA ?",
        a: "Oui, l'APA (Allocation Personnalisée d'Autonomie) peut financer du matériel non-LPP au titre du « soutien à la vie quotidienne ». Faites la demande auprès de votre conseil départemental.",
      },
      {
        q: "La PCH peut-elle financer COALA ?",
        a: "Oui, dans le cadre de la PCH « aides techniques » (volet 3). Le MDPH évalue au cas par cas. Notre équipe peut fournir un certificat d'usage si besoin.",
      },
      {
        q: "Existe-t-il un crédit d'impôt aidants ?",
        a: "Le crédit d'impôt « services à la personne » (50%) peut couvrir COALA si la blouse est utilisée par un intervenant déclaré (auxiliaire de vie, SAAD). Demandez une facture détaillée à l'achat.",
      },
      {
        q: "Ma mutuelle peut-elle prendre en charge ?",
        a: "Variable selon les contrats. Les mutuelles « santé/dépendance » remboursent parfois jusqu'à 100 € sur présentation de facture. Demandez à votre mutuelle si elle propose un forfait « aide aux aidants ».",
      },
    ],
  },
  {
    id: "pros",
    label: "Pros & établissements",
    desc: "EHPAD, hôpital, SAAD, ADMR",
    items: [
      {
        q: "Quel délai pour un devis pros ?",
        a: "Sous 48h ouvrées. Un membre de notre équipe pros vous rappelle pour comprendre votre terrain et envoie un devis personnalisé.",
      },
      {
        q: "La formation est-elle vraiment incluse ?",
        a: "Oui, dès 5 blouses commandées. Format 90 minutes, en présentiel ou visio, animée par une ergothérapeute Connect Link. Inclut un livret terrain de 12 pages.",
      },
      {
        q: "Avez-vous des conditions multi-sites ?",
        a: "Oui. Tarifs dégressifs, livraisons groupées, référent dédié pour les groupes, ESMS, fédérations à partir de 50 blouses. Voir le pack « Flotte » sur notre page Pros.",
      },
      {
        q: "Peut-on personnaliser la blouse (logo, nom du service) ?",
        a: "Oui, sérigraphie ou broderie possible à partir de 25 unités. Délai de production : +10 jours ouvrés. Sans surcoût pour les commandes ≥ 50 unités.",
      },
      {
        q: "Comment se passe la facturation pros ?",
        a: "Facture sur 30 jours (Net 30) après validation du devis. Virement, mandat administratif ou Chorus Pro pour les structures publiques.",
      },
    ],
  },
  {
    id: "lavage",
    label: "Lavage & entretien",
    desc: "Comment laver, sécher, ranger",
    items: [
      {
        q: "À quelle température laver COALA ?",
        a: "Machine 90°C en cycle normal, lessive standard. Pas d'adoucissant (réduit la résistance des coutures). Pas de blanchiment au chlore.",
      },
      {
        q: "Peut-on sécher en tambour ?",
        a: "Oui, séchage tambour autorisé température moyenne. Idéalement séchage à plat ou sur cintre pour préserver la coupe.",
      },
      {
        q: "Et le repassage ?",
        a: "Non nécessaire. Si vous y tenez : fer moyen, jamais sur les zones de prise renforcées.",
      },
      {
        q: "Comment ranger COALA ?",
        a: "Pliée à plat dans un endroit sec. La mallette de transport individuelle (incluse pour les pros) maintient la blouse en bon état même en sacoche.",
      },
    ],
  },
];

const TOTAL_QUESTIONS = FAQ_DATA.reduce((acc, cat) => acc + cat.items.length, 0);

/* ── JSON-LD ── */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_DATA.flatMap((cat) =>
    cat.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    }))
  ),
};

/* ── Accordion item ── */
function AccordionItem({
  id,
  question,
  answer,
  isOpen,
  onToggle,
}: {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = `${id}-panel`;
  const btnId = `${id}-btn`;
  const answerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="fq-item">
      <button
        id={btnId}
        className="fq-item-btn"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span>{question}</span>
        <span className={`fq-item-icon${isOpen ? " fq-item-icon--open" : ""}`}>
          {isOpen ? <MinusIcon /> : <PlusIcon />}
        </span>
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={btnId}
        className={`fq-item-answer${isOpen ? " fq-item-answer--open" : ""}`}
        ref={answerRef}
      >
        <p>{answer}</p>
      </div>
    </div>
  );
}

/* ── Hero ── */
function FaqHero() {
  return (
    <section className="fq-hero">
      <div className="c-container">
        <div className="fq-hero-inner c-reveal">
          <p className="c-eyebrow" style={{ justifyContent: "center" }}>
            <span className="c-dot" />Centre d'aide
          </p>
          <h1 className="c-h1 fq-hero-title">
            Toutes les questions,<br />une <em>réponse</em> chacune.
          </h1>
          <p className="c-lede fq-hero-lede">
            Six catégories, quelque trente réponses détaillées. Tapez un mot-clé,
            parcourez par thème, ou écrivez-nous directement si vous ne trouvez pas.
          </p>
          <div className="fq-hero-ctas">
            <a href="#categories" className="c-btn c-btn--ghost">
              Parcourir les catégories <ArrowIcon className="c-arr" />
            </a>
          </div>
          <div className="fq-hero-meta">
            <span>Aidants familiaux</span>
            <span className="fq-sep">·</span>
            <span>Pros &amp; établissements</span>
            <span className="fq-sep">·</span>
            <span>Mise à jour mensuelle</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Main FAQ content ── */
function FaqContent() {
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    if (!query.trim()) return FAQ_DATA;
    const q = query.toLowerCase();
    return FAQ_DATA.map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (it) => it.q.toLowerCase().includes(q) || it.a.toLowerCase().includes(q)
      ),
    })).filter((cat) => cat.items.length > 0);
  }, [query]);

  const filteredCount = filtered.reduce((acc, cat) => acc + cat.items.length, 0);

  const toggleItem = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section id="categories" className="fq-section">
      <div className="c-container">
        {/* Search */}
        <div className="fq-search-wrap c-reveal">
          <div className="fq-search-row">
            <div className="fq-search-box">
              <span className="fq-search-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" />
                </svg>
              </span>
              <input
                ref={searchRef}
                type="search"
                className="fq-search-input"
                placeholder={`Rechercher dans ${TOTAL_QUESTIONS} questions…`}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Rechercher dans la FAQ"
              />
              {query && (
                <button
                  className="fq-search-clear"
                  onClick={() => { setQuery(""); searchRef.current?.focus(); }}
                  aria-label="Effacer la recherche"
                >
                  ×
                </button>
              )}
            </div>
            <div className="fq-search-meta">
              {query ? (
                <>
                  {filteredCount} résultat{filteredCount !== 1 ? "s" : ""} ·{" "}
                  <button className="fq-link" onClick={() => setQuery("")}>tout afficher</button>
                </>
              ) : (
                <>6 catégories · {TOTAL_QUESTIONS} questions au total</>
              )}
            </div>
          </div>
        </div>

        {/* Grid: TOC + content */}
        <div className="fq-grid">
          {/* Sidebar TOC */}
          <aside className="fq-toc c-reveal" aria-label="Catégories">
            <div className="fq-toc-label">Catégories</div>
            <nav>
              {FAQ_DATA.map((cat) => (
                <a
                  key={cat.id}
                  href={`#cat-${cat.id}`}
                  className="fq-toc-link"
                >
                  <span>{cat.label}</span>
                  <span className="fq-toc-count">{cat.items.length}</span>
                </a>
              ))}
            </nav>
            <div className="fq-toc-help">
              <div className="fq-toc-help-tag">Pas de réponse ?</div>
              <Link to="/contact" className="fq-toc-help-link">
                Écrire à notre équipe <ArrowIcon className="c-arr" />
              </Link>
            </div>
          </aside>

          {/* Categories */}
          <div className="fq-cats">
            {filtered.map((cat) => (
              <section key={cat.id} id={`cat-${cat.id}`} className="fq-cat">
                <header className="fq-cat-head">
                  <p className="fq-cat-tag">{cat.label}</p>
                  <h2 className="c-h2">{cat.desc}</h2>
                  <p className="fq-cat-meta">
                    {cat.items.length} question{cat.items.length !== 1 ? "s" : ""}
                  </p>
                </header>
                <div className="fq-list" role="list">
                  {cat.items.map((item, i) => {
                    const id = `${cat.id}-${i}`;
                    return (
                      <div key={id} role="listitem">
                        <AccordionItem
                          id={id}
                          question={item.q}
                          answer={item.a}
                          isOpen={openId === id}
                          onToggle={() => toggleItem(id)}
                        />
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}

            {filtered.length === 0 && (
              <div className="fq-empty" role="status">
                <div className="fq-empty-icon" aria-hidden="true">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
                    <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" />
                  </svg>
                </div>
                <h3 className="c-h3" style={{ marginTop: 16 }}>
                  Aucune réponse pour « {query} ».
                </h3>
                <p style={{ marginTop: 8, color: "var(--ink-2)" }}>
                  Reformulez votre recherche, ou écrivez-nous directement.
                </p>
                <Link to="/contact" className="c-btn c-btn--secondary" style={{ marginTop: 24 }}>
                  Nous écrire <ArrowIcon className="c-arr" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── CrossLink ── */
function CrossLink() {
  const items = [
    { eyebrow: "Toujours pas trouvé ?", title: "Écrire à l'équipe COALA", to: "/contact" },
    { eyebrow: "Vous équipez une équipe ?", title: "Devis pros sous 48h", to: "/devis" },
    { eyebrow: "Le produit en détail", title: "Voir la fiche complète", to: "/la-blouse-coala" },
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
export default function Faq() {
  useReveal();

  return (
    <div className="coala-page">
      <Helmet>
        <title>COALA — FAQ complète · centre d'aide</title>
        <meta name="description" content="Toutes les questions sur la blouse COALA : produit, usage, achat, financement, pros, lavage. Recherche par mot-clé et 6 catégories." />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="COALA — FAQ complète · centre d'aide" />
        <meta property="og:description" content="Toutes vos questions sur la blouse COALA : produit, usage, achat, financement, lavage. Recherche par mot-clé et 6 catégories." />
        <meta property="og:url" content="https://blousecoala.fr/faq" />
        <meta property="og:site_name" content="COALA" />
        <meta property="og:image" content="https://shop.connectlink.fr/cdn/shop/files/Logo_COALA_carre.png?width=1200&height=630&crop=center" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="COALA — FAQ complète" />
        <meta name="twitter:description" content="Toutes vos questions sur la blouse COALA : produit, usage, achat, financement, lavage." />
        <meta name="twitter:image" content="https://shop.connectlink.fr/cdn/shop/files/Logo_COALA_carre.png?width=1200&height=630&crop=center" />
        <link rel="canonical" href="https://blousecoala.fr/faq" />
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      <NavBar />
      <main>
        <FaqHero />
        <FaqContent />
        <CrossLink />
      </main>
      <Footer />
    </div>
  );
}
