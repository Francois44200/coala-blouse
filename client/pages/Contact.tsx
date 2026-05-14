import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

export default function Contact() {
  return (
    <div className="coala-page">
      <Helmet>
        <title>Contact — Connect Link / COALA</title>
        <meta name="description" content="Contactez l'équipe Connect Link pour toute question sur COALA : commande, devis, démonstration, partenariat." />
        <link rel="canonical" href="https://connectlink.fr/contact" />
      </Helmet>
      <NavBar />
      <main>
        {/* TODO: real content for /contact — contact form + coordinates */}
        <section className="c-section-pad-lg">
          <div className="c-container">
            <p className="c-eyebrow"><span className="c-dot" />Nous joindre</p>
            <h1 className="c-h-display" style={{ marginTop: 16, maxWidth: "16ch" }}>
              Contactez-<em>nous</em>.
            </h1>
            <p className="c-lede" style={{ marginTop: 24, maxWidth: "52ch" }}>
              Formulaire de contact en cours de préparation. Pour toute demande urgente, écrivez-nous directement.
            </p>
            <div style={{
              marginTop: "40px", padding: "32px", background: "var(--bg-elev)",
              borderRadius: "var(--r-lg)", border: "1px solid var(--hair)",
              maxWidth: "480px", display: "flex", flexDirection: "column", gap: "12px",
            }}>
              <p style={{ margin: 0, fontSize: "14px", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>Connect Link</p>
              <a href="mailto:hello@connectlink.fr" style={{ fontSize: "18px", color: "var(--ink)", fontWeight: 500, textDecoration: "none" }}>hello@connectlink.fr</a>
              <p style={{ margin: 0, fontSize: "14px", color: "var(--ink-2)" }}>Atelier de Roubaix · France</p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "32px", alignItems: "center" }}>
              <Link to="/devis" className="c-btn c-btn--primary">
                Demander un devis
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
