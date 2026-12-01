import { FAQ_DATA } from "@/data/faq";

export const SITE_URL = "https://blousecoala.fr";

// Photo principale de la home (visuel hero, client/pages/Index.tsx), servie en JPEG 1200 px.
export const DEFAULT_OG_IMAGE =
  "https://cdn.builder.io/api/v1/image/assets%2F33a0e32dc3d5463190cd2187a5e32ffb%2F3db594d5efc34d709b60baa2c75efe10?format=jpeg&width=1200";

// Valeur devinée : logo carré COALA hébergé sur la boutique Shopify (aucun logo carré dans /public).
const ORGANIZATION_LOGO = "https://shop.connectlink.fr/cdn/shop/files/Logo_COALA_carre.png";

// Valeur devinée : première photo de la galerie produit (blouse seule, poignées déployées).
const PRODUCT_IMAGE =
  "https://cdn.shopify.com/s/files/1/0928/2342/1309/files/Coala4poignees.png?v=1769697464&width=1200";

export type SeoPath =
  | "/"
  | "/la-blouse-coala"
  | "/j-aide-un-proche"
  | "/j-equipe-une-equipe"
  | "/comment-ca-marche"
  | "/preuves-resultats"
  | "/faq"
  | "/a-propos"
  | "/contact"
  | "/devis"
  | "/facture-aides-subventions"
  | "/questions-sur-coala"
  | "/vu-sur-instagram"
  | "/mentions-legales";

type PageSeo = {
  title: string;
  description: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>;
};

export const canonicalFor = (path: SeoPath) => (path === "/" ? SITE_URL + "/" : SITE_URL + path);

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Connect Link",
  url: SITE_URL + "/",
  logo: ORGANIZATION_LOGO,
  email: "contact@connectlink.fr",
  address: {
    "@type": "PostalAddress",
    streetAddress: "70 rue du Docteur Yersin",
    postalCode: "59120",
    addressLocality: "Loos",
    addressCountry: "FR",
  },
  sameAs: [
    "https://www.youtube.com/@ConnectLink-COALA",
    "https://www.linkedin.com/company/connect-link-blouse-coala",
    "https://www.instagram.com/coala_connectlink/",
  ],
};

const productDescription =
  "Découvrez la blouse COALA : principe, bénéfices, mode d'emploi et caractéristiques d'une aide au transfert légère, pensée pour le terrain.";

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Blouse COALA",
  brand: { "@type": "Brand", name: "COALA" },
  description: productDescription,
  image: PRODUCT_IMAGE,
  url: SITE_URL + "/la-blouse-coala",
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "EUR",
    lowPrice: "129",
    highPrice: "199",
    offerCount: 3,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_DATA.flatMap((cat) =>
    cat.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  ),
};

export const PAGES: Record<SeoPath, PageSeo> = {
  "/": {
    title: "Blouse COALA – La blouse de transfert pour aidants et soignants",
    description:
      "COALA facilite les transferts du quotidien, réduit les efforts physiques et aide à sécuriser l'accompagnement des personnes dépendantes.",
    jsonLd: organizationJsonLd,
  },
  "/la-blouse-coala": {
    title: "La blouse COALA – Aide textile au transfert",
    description: productDescription,
    jsonLd: productJsonLd,
  },
  "/j-aide-un-proche": {
    title: "J'aide un proche – Blouse COALA pour les aidants",
    description:
      "Vous aidez un proche au quotidien ? COALA vous aide à accompagner les transferts avec plus de stabilité et moins d'effort.",
  },
  "/j-equipe-une-equipe": {
    title: "J'équipe une équipe – COALA pour les professionnels",
    description:
      "Prévention des TMS et sécurité des transferts : équipez vos équipes avec COALA. Devis, démonstration et commande groupée.",
  },
  "/comment-ca-marche": {
    title: "Comment ça marche – Utiliser la blouse COALA",
    description:
      "S'équiper, accompagner, se déséquiper : le mode d'emploi de la blouse COALA en quelques étapes simples, avec vidéo.",
  },
  "/preuves-resultats": {
    title: "Preuves et résultats – Retours terrain sur COALA",
    description:
      "Retours d'expérience, prix, partenaires et articles de presse autour de la blouse de transfert COALA.",
  },
  "/faq": {
    title: "FAQ – Questions fréquentes sur la blouse COALA",
    description:
      "Taille, entretien, usage, facture, commande pour une structure : toutes les réponses sur la blouse de transfert COALA.",
    jsonLd: faqJsonLd,
  },
  "/a-propos": {
    title: "À propos – Connect Link, créateur de la blouse COALA",
    description:
      "Connect Link, créée en 2022 et basée à Eurasanté (Loos), conçoit la blouse COALA pour prévenir les risques liés aux transferts.",
  },
  "/contact": {
    title: "Contact – Blouse COALA",
    description:
      "Une question sur la blouse COALA ? Contactez l'équipe Connect Link, particuliers comme professionnels.",
  },
  "/devis": {
    title: "Demander un devis – Blouse COALA pour les structures",
    description:
      "EHPAD, services à domicile, établissements de soin : demandez un devis pour équiper vos équipes avec la blouse COALA.",
  },
  "/facture-aides-subventions": {
    title: "Facture, aides et subventions – Blouse COALA",
    description:
      "Après votre achat, une facture acquittée vous est fournie, utilisable dans vos démarches d'aide selon les dispositifs auxquels vous êtes éligible.",
  },
  "/questions-sur-coala": {
    title: "COALA, concrètement : ce que la blouse fait et ne fait pas",
    description:
      "COALA n'est pas un lève-personne. Ce que la blouse permet, ses limites et les situations où elle est adaptée, expliqués simplement.",
  },
  "/vu-sur-instagram": {
    title: "Vu sur Instagram – La blouse COALA en 30 secondes",
    description:
      "Vous avez vu COALA sur Instagram ? Découvrez en 30 secondes comment la blouse aide à accompagner les transferts.",
  },
  "/mentions-legales": {
    title: "Mentions légales – Blouse COALA",
    description: "Mentions légales du site blousecoala.fr, édité par Connect Link.",
    noindex: true,
  },
};
