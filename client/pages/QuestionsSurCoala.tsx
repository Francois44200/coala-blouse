import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

export default function QuestionsSurCoala() {
  return (
    <div className="coala-page">
      <Helmet>
        <title>COALA — Questions, objections, ce que la blouse fait et ne fait pas</title>
        <meta name="description" content="Toutes vos questions sur COALA : ce que la blouse fait, ne fait pas, les objections courantes et les réponses honnêtes de l'équipe Connect Link." />
        <link rel="canonical" href="https://blousecoala.fr/questions-sur-coala" />
      </Helmet>
      <NavBar />
      <main>
        {/* TODO: real content for /questions-sur-coala — objections, limites, comparaisons, honnêteté */}
        <section className="c-section-pad-lg">
          <div className="c-container">
            <p className="c-eyebrow"><span className="c-dot" />Questions &amp; objections</p>
            <h1 className="c-h-display" style={{ marginTop: 16, maxWidth: "18ch" }}>
              Questions sur{" "}<br /><em>COALA</em>.
            </h1>
            <p className="c-lede" style={{ marginTop: 24, maxWidth: "52ch" }}>
              Ce que la blouse fait, ce qu'elle ne fait pas, les objections courantes. Cette page est en cours de préparation.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "40px", alignItems: "center" }}>
              <Link to="/faq" className="c-btn c-btn--primary">
                Voir la FAQ complète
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
