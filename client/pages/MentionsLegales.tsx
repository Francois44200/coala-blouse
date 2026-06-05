import { Helmet } from "react-helmet-async";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

export default function MentionsLegales() {
  return (
    <div className="coala-page">
      <Helmet>
        <title>Mentions légales — Connect Link</title>
        <meta name="description" content="Mentions légales du site connectlink.fr — éditeur, hébergeur, propriété intellectuelle." />
        <link rel="canonical" href="https://blousecoala.fr/mentions-legales" />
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
                <p>
                  <strong>Connect Link SAS</strong><br />
                  70 rue du Docteur Versin<br />
                  59120 Loos · France<br />
                  Email : <a href="mailto:contact@connectlink.fr" style={{ color: "var(--accent)", textDecoration: "none" }}>contact@connectlink.fr</a>
                </p>
              </div>
              <div>
                <h2 style={{ fontSize: "17px", fontWeight: 500, color: "var(--ink)", marginBottom: "12px" }}>Hébergement</h2>
                <p>
                  Ce site est hébergé par <strong>Netlify</strong><br />
                  <a href="https://netlify.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "none" }}>www.netlify.com</a>
                </p>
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
