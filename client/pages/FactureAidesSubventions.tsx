import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

export default function FactureAidesSubventions() {
  return (
    <div className="coala-page">
      <Helmet>
        <title>COALA — Facture acquittée, aides et subventions</title>
        <meta name="description" content="COALA peut être financée par l'APA, la PCH, le crédit d'impôt aidants. Découvrez les aides disponibles et comment obtenir votre facture acquittée." />
        <link rel="canonical" href="https://blousecoala.fr/facture-aides-subventions" />
      </Helmet>
      <NavBar />
      <main>
        {/* TODO: real content for /facture-aides-subventions — APA, PCH, crédit impôt, mutuelles */}
        <section className="c-section-pad-lg">
          <div className="c-container">
            <p className="c-eyebrow"><span className="c-dot" />Financement</p>
            <h1 className="c-h-display" style={{ marginTop: 16, maxWidth: "20ch" }}>
              Facture, aides et<br /><em>subventions</em>.
            </h1>
            <p className="c-lede" style={{ marginTop: 24, maxWidth: "52ch" }}>
              COALA peut être financée par plusieurs dispositifs selon votre situation. Voici les principales options disponibles.
            </p>

            <div style={{ marginTop: 56, display: "flex", flexDirection: "column", gap: 40, maxWidth: "680px" }}>
              <div>
                <h2 style={{ fontSize: 22, fontWeight: 600, color: "var(--ink)", marginBottom: 12 }}>Achat direct</h2>
                <p style={{ color: "var(--ink-2)", fontSize: 15, lineHeight: 1.65 }}>
                  COALA est disponible à l'achat sur <a href="https://shop.connectlink.fr" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "underline" }}>shop.connectlink.fr</a> au prix de 189 € TTC, avec livraison offerte en France métropolitaine.
                </p>
              </div>
              <div>
                <h2 style={{ fontSize: 22, fontWeight: 600, color: "var(--ink)", marginBottom: 12 }}>Facture acquittée</h2>
                <p style={{ color: "var(--ink-2)", fontSize: 15, lineHeight: 1.65 }}>
                  Une facture acquittée est fournie automatiquement après chaque achat. Elle est indispensable pour constituer vos dossiers d'aide (APA, PCH, mutuelles, comité d'entreprise).
                </p>
              </div>
              <div>
                <h2 style={{ fontSize: 22, fontWeight: 600, color: "var(--ink)", marginBottom: 12 }}>Constitution du dossier</h2>
                <p style={{ color: "var(--ink-2)", fontSize: 15, lineHeight: 1.65 }}>
                  {/* À VALIDER : détail des pièces à joindre selon chaque dispositif */}
                  Pour chaque dispositif (APA, PCH, crédit d'impôt aidants, mutuelle), les pièces justificatives varient. Notre équipe peut vous orienter sans promettre de prise en charge automatique.
                </p>
              </div>
              <div>
                <h2 style={{ fontSize: 22, fontWeight: 600, color: "var(--ink)", marginBottom: 12 }}>Selon votre éligibilité</h2>
                <p style={{ color: "var(--ink-2)", fontSize: 15, lineHeight: 1.65 }}>
                  {/* À VALIDER : conditions exactes APA, PCH, crédit d'impôt — à confirmer avec Connect Link avant publication */}
                  L'APA (Allocation Personnalisée d'Autonomie) et la PCH (Prestation de Compensation du Handicap) peuvent financer partiellement COALA. Le crédit d'impôt aidants (50 % des dépenses) peut également s'appliquer.
                </p>
              </div>
              <div>
                <h2 style={{ fontSize: 22, fontWeight: 600, color: "var(--ink)", marginBottom: 12 }}>Être accompagné</h2>
                <p style={{ color: "var(--ink-2)", fontSize: 15, lineHeight: 1.65 }}>
                  Notre équipe répond à vos questions sur le financement par email ou par téléphone. Contactez-nous avant votre achat si vous souhaitez être orienté.
                </p>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "48px", alignItems: "center" }}>
              <Link to="/faq" className="c-btn c-btn--primary">
                Voir la FAQ financement
              </Link>
              <Link to="/contact" className="c-btn c-btn--ghost">
                Nous poser une question →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
