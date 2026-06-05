import { Helmet } from "react-helmet-async";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

export default function Cgv() {
  return (
    <div className="coala-page">
      <Helmet>
        <title>CGV — Connect Link</title>
        <meta name="description" content="Conditions générales de vente de Connect Link — achat de la blouse COALA." />
        <link rel="canonical" href="https://blousecoala.fr/cgv" />
        <meta name="robots" content="noindex" />
      </Helmet>
      <NavBar />
      <main>
        {/* TODO: real content for /cgv */}
        <section className="c-section-pad-lg">
          <div className="c-container" style={{ maxWidth: "760px" }}>
            <h1 className="c-h1">Conditions générales de vente</h1>
            <div style={{ marginTop: "48px", color: "var(--ink-2)", fontSize: "15px", lineHeight: "1.65" }}>
              <p>{/* TODO: validate with Connect Link */} CGV complètes à renseigner (commande, paiement, livraison, retours, garantie, litiges).</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
