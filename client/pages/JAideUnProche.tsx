import { Helmet } from "react-helmet-async";
import { ChevronRight, Heart, Shield, Leaf, Users, CheckCircle2, ArrowRight } from "lucide-react";

export default function JAideUnProche() {
  const faqItems = [
    {
      q: "COALA convient-elle à mon proche ?",
      a: "COALA est adaptée à toute personne nécessitant une aide au transfert, du XS au XXL, valide ou semi-valide. Pour les pathologies spécifiques (escarres avancées, post-opératoire récent), demandez l'avis de l'équipe soignante.",
    },
    {
      q: "Combien de temps dure une blouse ?",
      a: "En usage domestique (1-2 transferts/jour) : 4-6 ans. En usage professionnel (10-15 transferts/jour) : 18-24 mois. Le tissu résiste à 200+ cycles de lavage à 90°C.",
    },
    {
      q: "Est-ce remboursé par la sécu ou la mutuelle ?",
      a: "COALA n'est pas inscrite à la Liste des Produits et Prestations. Cependant, plusieurs aides peuvent financer la blouse : APA, PCH, crédit d'impôt aidants. Contactez-nous pour plus d'information.",
    },
    {
      q: "Puis-je essayer avant d'acheter ?",
      a: "Retour gratuit sous 30 jours, sans condition. La blouse vous est livrée scellée pour l'hygiène ; si le sceau n'est pas ouvert, échange ou remboursement immédiat.",
    },
  ];

  const benefits = [
    {
      icon: Shield,
      title: "Sécurise le geste",
      description: "Prises renforcées, points d'appui répartis, anti-glissement",
    },
    {
      icon: Leaf,
      title: "Respecte la personne",
      description: "Tissu doux, port digne, vêtements gardés pendant le transfert",
    },
    {
      icon: Heart,
      title: "Préserve votre dos",
      description: "Posture corrigée, effort réparti, moins de tensions lombaires",
    },
    {
      icon: Users,
      title: "Maintient l'autonomie",
      description: "La personne peut participer activement au mouvement",
    },
  ];

  const stats = [
    { value: "−42%", label: "de tension lombaire mesurée chez les aidants" },
    { value: "×1,6", label: "de participation active de la personne" },
    { value: "98%", label: "recommanderaient COALA à un proche" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: "COALA - Blouse de transfert réutilisable",
        description: "Blouse textile innovante conçue pour accompagner les gestes de transfert du quotidien, soulager les aidants et sécuriser les personnes accompagnées.",
        image: "https://shop.connectlink.fr/coala-blouse.jpg",
        brand: {
          "@type": "Brand",
          name: "Connect Link",
        },
        manufacturer: {
          "@type": "Organization",
          name: "Connect Link",
          url: "https://connectlink.fr",
          address: {
            "@type": "PostalAddress",
            addressCity: "Roubaix",
            addressCountry: "FR",
          },
        },
        offers: {
          "@type": "Offer",
          url: "https://shop.connectlink.fr",
          priceCurrency: "EUR",
          price: "189",
          availability: "https://schema.org/InStock",
          eligibleRegion: "FR",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.8",
          bestRating: "5",
          worstRating: "1",
          ratingCount: "312",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>J'aide un proche - COALA Blouse de transfert | Connect Link</title>
        <meta
          name="description"
          content="Vous aidez un proche au quotidien ? COALA soulage les aidants et sécurise les transferts. Découvrez comment cette blouse textile fait la différence à domicile."
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="J'aide un proche — Blouse COALA pour aidants" />
        <meta property="og:description" content="Blouse textile pour accompagner les transferts. Lavable, réutilisable, conçue en France." />
        <meta property="og:url" content="https://blousecoala.fr/j-aide-un-proche" />
        <meta property="og:site_name" content="COALA" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="J'aide un proche — COALA" />
        <meta name="twitter:description" content="La blouse de transfert pour accompagner un proche au quotidien. Conçue en France." />
        <link rel="canonical" href="https://blousecoala.fr/j-aide-un-proche" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 py-20 md:py-32">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-900">
                <Heart className="h-4 w-4" />
                Conçu pour les aidants familiaux
              </div>
              <h1 className="mb-6 text-4xl font-bold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
                J'aide un proche.<br />
                <span className="text-blue-600">COALA m'aide.</span>
              </h1>
              <p className="mb-8 text-lg text-slate-600 md:text-xl">
                Chaque jour, vous aidez votre proche au transfert. COALA accompagne ce geste pour soulager votre dos, sécuriser le mouvement et préserver la dignité.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <a
                  href="https://shop.connectlink.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
                >
                  Commander la blouse
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#faq"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-50"
                >
                  En savoir plus
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-bold text-slate-900">Pourquoi COALA ?</h2>
            <p className="mb-12 text-lg text-slate-600">
              Une solution pensée spécifiquement pour les aidants familiaux
            </p>
            <div className="grid gap-8 md:grid-cols-2">
              {benefits.map((benefit, idx) => {
                const Icon = benefit.icon;
                return (
                  <div key={idx} className="rounded-lg border border-slate-200 bg-white p-6 transition hover:shadow-md">
                    <Icon className="mb-4 h-8 w-8 text-blue-600" />
                    <h3 className="mb-2 font-semibold text-slate-900">{benefit.title}</h3>
                    <p className="text-slate-600">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-bold text-slate-900">Comment ça marche ?</h2>
            <p className="mb-12 text-lg text-slate-600">
              Trois gestes simples pour accompagner le transfert en toute sécurité
            </p>
            <ol className="space-y-8">
              {[
                {
                  num: "01",
                  title: "Enfiler",
                  desc: "Votre proche porte COALA comme une blouse classique. Mise en place rapide, par devant ou par le bas.",
                },
                {
                  num: "02",
                  title: "Saisir les zones de prise",
                  desc: "Identifiez les poignées renforcées (épaules, taille, hanches). Position basse, dos droit.",
                },
                {
                  num: "03",
                  title: "Transférer",
                  desc: "Guidez le mouvement sans forcer. Lit, fauteuil, sortie de salle de bain — le geste est fluide.",
                },
              ].map((step, idx) => (
                <li key={idx} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                      {step.num}
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-slate-900">{step.title}</h3>
                    <p className="text-slate-600">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-center text-3xl font-bold text-slate-900">Résultats mesurés</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="mb-2 text-4xl font-bold text-blue-600 md:text-5xl">{stat.value}</div>
                  <p className="text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Details */}
        <section className="bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-3xl font-bold text-slate-900">Le produit</h2>
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="mb-4 font-semibold text-slate-900">Spécifications</h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>Polyester technique 240 g/m²</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>4 zones de prise renforcées</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>Tailles XS à XXL</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>Lavable à 90°C · 200+ cycles</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>Conçu et fabriqué en France</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="mb-4 font-semibold text-slate-900">Engagements</h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>Livraison France offerte</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>30 jours satisfait ou remboursé</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>Facture acquittée fournie</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>Support client humain</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>Tutoriels vidéo inclus</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-3xl font-bold text-slate-900">Questions fréquentes</h2>
            <div className="space-y-6">
              {faqItems.map((item, idx) => (
                <details key={idx} className="group rounded-lg border border-slate-200 p-6">
                  <summary className="flex cursor-pointer items-center justify-between font-semibold text-slate-900">
                    {item.q}
                    <span className="transition group-open:rotate-180">
                      <ChevronRight className="h-5 w-5 text-slate-600" />
                    </span>
                  </summary>
                  <p className="mt-4 text-slate-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-700 py-16 md:py-24">
          <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">Prêt à essayer COALA ?</h2>
            <p className="mb-8 text-lg text-blue-100">
              30 jours pour tester à domicile. Livraison gratuite. Retours sans question.
            </p>
            <a
              href="https://shop.connectlink.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              Commander maintenant
              <ArrowRight className="h-4 w-4" />
            </a>
            <p className="mt-6 text-sm text-blue-100">
              Besoin de conseil ? Appelez-nous ou écrivez : support@connectlink.fr
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
