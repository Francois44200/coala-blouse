import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

export default function CommentCaMarche() {
  return (
    <div className="coala-page">
      <Helmet>
        <title>COALA — Comment ça marche</title>
        <meta name="description" content="Découvrez comment utiliser la blouse COALA pour les transferts : geste, technique, cas d'usage, formation." />
        <link rel="canonical" href="https://connectlink.fr/comment-ca-marche" />
      </Helmet>
      <NavBar />
      <main>
        {/* TODO: real content for /comment-ca-marche */}
        <section className="c-section-pad-lg stub-hero">
          <div className="c-container">
            <p className="c-eyebrow"><span className="c-dot" />Guide d'utilisation</p>
            <h1 className="c-h-display" style={{ marginTop: 16, maxWidth: "18ch" }}>
              Comment ça<br /><em>marche</em>.
            </h1>
            <p className="c-lede" style={{ marginTop: 24, maxWidth: "52ch" }}>
              Cette page détaillera le geste de transfert avec COALA, les cas d'usage et la technique recommandée. Elle est en cours de préparation.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "40px", alignItems: "center" }}>
              <Link to="/la-blouse-coala" className="c-btn c-btn--primary c-btn--lg">
                Voir la fiche produit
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
