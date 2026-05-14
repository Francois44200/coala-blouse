import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

export default function Devis() {
  return (
    <div className="coala-page">
      <Helmet>
        <title>COALA — Demander un devis (structures de soin)</title>
        <meta name="description" content="Demandez un devis COALA pour équiper vos équipes. Structures d'aide à domicile, EHPAD, hôpitaux : devis personnalisé sous 48h." />
        <link rel="canonical" href="https://connectlink.fr/devis" />
      </Helmet>
      <NavBar />
      <main>
        {/* TODO: real content for /devis — contact form, devis request */}
        <section className="c-section-pad-lg">
          <div className="c-container">
            <p className="c-eyebrow"><span className="c-dot" />Professionnels &amp; structures</p>
            <h1 className="c-h-display" style={{ marginTop: 16, maxWidth: "20ch" }}>
              Demander un devis<br />pour vos <em>équipes</em>.
            </h1>
            <p className="c-lede" style={{ marginTop: 24, maxWidth: "52ch" }}>
              Formulaire de demande de devis en cours de préparation. En attendant, contactez-nous directement par email ou via la page contact.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "40px", alignItems: "center" }}>
              <Link to="/contact" className="c-btn c-btn--primary c-btn--lg">
                Nous contacter
              </Link>
              <Link to="/j-equipe-une-equipe" className="c-btn c-btn--ghost">
                Voir le parcours pro →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
