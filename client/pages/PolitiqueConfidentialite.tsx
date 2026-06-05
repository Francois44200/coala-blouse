import { Helmet } from "react-helmet-async";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

export default function PolitiqueConfidentialite() {
  return (
    <div className="coala-page">
      <Helmet>
        <title>Politique de confidentialité — Connect Link</title>
        <meta name="description" content="Politique de confidentialité de Connect Link — collecte, traitement et protection des données personnelles." />
        <link rel="canonical" href="https://blousecoala.fr/politique-confidentialite" />
        <meta name="robots" content="noindex" />
      </Helmet>
      <NavBar />
      <main>
        {/* TODO: real content for /politique-confidentialite — RGPD, cookies, droits */}
        <section className="c-section-pad-lg">
          <div className="c-container" style={{ maxWidth: "760px" }}>
            <h1 className="c-h1">Politique de confidentialité</h1>
            <div style={{ marginTop: "48px", color: "var(--ink-2)", fontSize: "15px", lineHeight: "1.65" }}>
              <p>{/* TODO: validate with Connect Link */} Politique de confidentialité complète à renseigner (RGPD, droits des utilisateurs, cookies, données collectées).</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
