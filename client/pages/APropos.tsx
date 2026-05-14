import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

export default function APropos() {
  return (
    <div className="coala-page">
      <Helmet>
        <title>À propos — Connect Link, créateur de COALA</title>
        <meta name="description" content="Connect Link, entreprise roubaisienne créatrice de COALA, la blouse de transfert qui protège aidants et soignants." />
        <link rel="canonical" href="https://connectlink.fr/a-propos" />
      </Helmet>
      <NavBar />
      <main>
        {/* TODO: real content for /a-propos — histoire, équipe, valeurs, partenaires, presse */}
        <section className="c-section-pad-lg">
          <div className="c-container">
            <p className="c-eyebrow"><span className="c-dot" />L'entreprise</p>
            <h1 className="c-h-display" style={{ marginTop: 16, maxWidth: "18ch" }}>
              À propos de<br /><em>Connect Link</em>.
            </h1>
            <p className="c-lede" style={{ marginTop: 24, maxWidth: "52ch" }}>
              Connect Link est une entreprise roubaisienne qui conçoit et fabrique COALA, la blouse de transfert dédiée aux aidants et aux soignants. Cette page est en cours de préparation.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "40px", alignItems: "center" }}>
              <Link to="/contact" className="c-btn c-btn--primary">
                Nous contacter
              </Link>
              <Link to="/" className="c-btn c-btn--ghost">
                Retour à l'accueil →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
