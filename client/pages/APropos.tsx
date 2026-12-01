import { Seo } from "@/components/coala/Seo";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

export default function APropos() {
  return (
    <div className="coala-page">
      <Seo path="/a-propos" />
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
              Connect Link conçoit <strong>COALA</strong>, la blouse de transfert dédiée aux aidants familiaux et aux professionnels de santé, une innovation française brevetée. Notre mission est de réduire les risques de chute et les troubles musculo-squelettiques lors des transferts du quotidien.
            </p>
            <div style={{
              marginTop: "40px", padding: "32px", background: "var(--bg-2)",
              borderRadius: "var(--r-lg)", border: "1px solid var(--hair)",
            }}>
              <h2 style={{ fontSize: "18px", fontWeight: 600, color: "var(--ink)", marginBottom: "12px" }}>Notre engagement</h2>
              <ul style={{ margin: 0, paddingLeft: "20px", color: "var(--ink-2)", fontSize: "15px", lineHeight: "1.65" }}>
                <li style={{ marginBottom: "8px" }}><strong>Innovation française brevetée</strong> — Conception et brevet déposés par Connect Link</li>
                <li style={{ marginBottom: "8px" }}><strong>Qualité contrôlée</strong> — Contrôle qualité strict sur chaque série</li>
                <li style={{ marginBottom: "8px" }}><strong>Pour tous</strong> — Accessible aux aidants comme aux structures professionnelles</li>
                <li><strong>Efficace</strong> — Testé et approuvé par des aidants et professionnels</li>
              </ul>
            </div>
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
