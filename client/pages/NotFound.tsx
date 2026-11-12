import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "@/i18n/Link";
import { Helmet } from "react-helmet-async";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";
import { useLocale } from "@/i18n/LocaleContext";
import { LOCALE_INFO } from "@/i18n/locales";

const NotFound = () => {
  const location = useLocation();
  const { locale } = useLocale();

  useEffect(() => {
    console.error("404:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="coala-page">
      <Helmet htmlAttributes={{ lang: LOCALE_INFO[locale].htmlLang }}>
        <title>Page introuvable — COALA</title>
        <meta name="description" content="Cette page n'existe pas ou a été déplacée. Retournez à l'accueil COALA." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <NavBar />
      <main>
        <section className="c-section-pad-lg" style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
          <div className="c-container">
            <div style={{ maxWidth: "560px" }}>
              <p className="c-eyebrow"><span className="c-dot" />Erreur 404</p>
              <h1 className="c-h1" style={{ marginTop: 16 }}>Page introuvable.</h1>
              <p className="c-lede" style={{ marginTop: 20 }}>
                La page <code style={{ fontFamily: "ui-monospace, monospace", fontSize: "0.9em", background: "var(--bg-elev)", padding: "2px 6px", borderRadius: "4px" }}>{location.pathname}</code> n'existe pas ou a été déplacée.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "40px", alignItems: "center" }}>
                <Link page="home" className="c-btn c-btn--primary c-btn--lg">
                  Retour à l'accueil
                </Link>
                <Link page="faq" className="c-btn c-btn--secondary">
                  Voir la FAQ
                </Link>
                <Link page="contact" className="c-btn c-btn--ghost">
                  Nous contacter →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
