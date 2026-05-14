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
        <link rel="canonical" href="https://connectlink.fr/facture-aides-subventions" />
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
              COALA peut être financée par plusieurs dispositifs : APA, PCH, crédit d'impôt aidants, mutuelles. Cette page détaillera les démarches. Elle est en cours de préparation.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "40px", alignItems: "center" }}>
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
