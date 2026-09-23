import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

export default function VuSurInstagram() {
  return (
    <div className="coala-page">
      <Helmet>
        <title>COALA — Vu sur Instagram</title>
        <meta name="description" content="Vous avez vu COALA sur Instagram ? Voici tout ce que vous devez savoir sur la blouse de transfert en 30 secondes." />
        <link rel="canonical" href="https://blousecoala.fr/vu-sur-instagram" />
      </Helmet>
      <NavBar />
      <main>
        {/* TODO: real content for /vu-sur-instagram — landing page social, UGC, short pitch */}
        <section className="c-section-pad-lg">
          <div className="c-container">
            <p className="c-eyebrow"><span className="c-dot" />Bienvenue depuis Instagram</p>
            <h1 className="c-h-display" style={{ marginTop: 16, maxWidth: "22ch" }}>
              Vu sur Instagram ?{" "}<br />Voici COALA en{" "}<br /><em>30 secondes</em>.
            </h1>
            <p className="c-lede" style={{ marginTop: 24, maxWidth: "52ch" }}>
              COALA est la blouse de transfert qui soulage les aidants et sécurise les personnes accompagnées. Lavable, réutilisable, innovation française brevetée. Cette page est en cours de préparation.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "40px", alignItems: "center" }}>
              <a href="https://shop.connectlink.fr" target="_blank" rel="noopener noreferrer" className="c-btn c-btn--primary c-btn--lg">
                Commander · 189 €
              </a>
              <Link to="/" className="c-btn c-btn--ghost">
                En savoir plus →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
