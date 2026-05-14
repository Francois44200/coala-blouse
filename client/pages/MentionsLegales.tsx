import { Helmet } from "react-helmet-async";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

export default function MentionsLegales() {
  return (
    <div className="coala-page">
      <Helmet>
        <title>Mentions légales — Connect Link</title>
        <meta name="description" content="Mentions légales du site connectlink.fr — éditeur, hébergeur, propriété intellectuelle." />
        <meta name="robots" content="noindex" />
      </Helmet>
      <NavBar />
      <main>
        {/* TODO: real content for /mentions-legales */}
        <section className="c-section-pad-lg">
          <div className="c-container" style={{ maxWidth: "760px" }}>
            <h1 className="c-h1">Mentions légales</h1>
            <div style={{ marginTop: "48px", display: "flex", flexDirection: "column", gap: "32px", color: "var(--ink-2)", fontSize: "15px", lineHeight: "1.65" }}>
              <div>
                <h2 style={{ fontSize: "17px", fontWeight: 500, color: "var(--ink)", marginBottom: "12px" }}>Éditeur</h2>
                <p>Connect Link SAS — {/* TODO: validate with Connect Link */} SIRET, adresse, capital social à renseigner</p>
              </div>
              <div>
                <h2 style={{ fontSize: "17px", fontWeight: 500, color: "var(--ink)", marginBottom: "12px" }}>Hébergement</h2>
                <p>{/* TODO: validate with Connect Link */} Hébergeur à renseigner</p>
              </div>
              <div>
                <h2 style={{ fontSize: "17px", fontWeight: 500, color: "var(--ink)", marginBottom: "12px" }}>Propriété intellectuelle</h2>
                <p>L'ensemble du contenu de ce site (textes, images, marques) est la propriété de Connect Link. Toute reproduction est interdite sans autorisation écrite préalable.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
