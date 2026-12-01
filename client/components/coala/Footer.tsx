import { Link } from "react-router-dom";

const FlagIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 21V4M4 5h12l-2 4 2 4H4" />
  </svg>
);

export function Footer() {
  return (
    <footer className="c-footer">
      <div className="c-container">
        <div className="c-footer__top">
          <div>
            <Link to="/" className="c-logo" aria-label="COALA — Accueil">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F33a0e32dc3d5463190cd2187a5e32ffb%2Fb05481afa26c4be590a522f19604a999?format=webp&width=800&height=1200"
                alt="COALA"
                className="c-logo__img c-logo__img--footer"
              />
            </Link>
            <p className="c-footer__tag">
              Les vêtements techniques qui protègent<br />celles et ceux qui aident tant.
            </p>
            <p className="c-footer__by">
              Innovation française brevetée, par{" "}
              <Link to="/a-propos">Connect Link</Link>.
            </p>
          </div>

          <div className="c-footer__cols">
            <div className="c-footer__col">
              <h4>Le produit</h4>
              <Link to="/la-blouse-coala">La blouse COALA</Link>
              <Link to="/comment-ca-marche">Comment ça marche</Link>
              <Link to="/preuves-resultats">Preuves &amp; témoignages</Link>
              <Link to="/faq">FAQ</Link>
            </div>
            <div className="c-footer__col">
              <h4>Parcours</h4>
              <Link to="/j-aide-un-proche">J'aide un proche</Link>
              <Link to="/j-equipe-une-equipe">J'équipe une équipe</Link>
              <Link to="/devis">Demander un devis</Link>
              <Link to="/facture-aides-subventions">Facture &amp; subventions</Link>
            </div>
            <div className="c-footer__col">
              <h4>Entreprise</h4>
              <Link to="/a-propos">À propos de Connect Link</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div className="c-footer__col">
              <h4>Suivez-nous</h4>
              <a href="https://www.linkedin.com/company/connect-link-blouse-coala" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://www.youtube.com/@ConnectLink-COALA" target="_blank" rel="noopener noreferrer">YouTube</a>
              <a href="https://www.instagram.com/coala_connectlink/" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
          </div>
        </div>

        <div className="c-footer__bottom">
          <div className="c-footer__legal">
            <span>© 2025 Connect Link · COALA®&nbsp;</span>
            <Link to="/mentions-legales">Mentions légales</Link>
            <a href="https://shop.connectlink.fr/policies/privacy-policy" target="_blank" rel="noopener noreferrer">Politique de confidentialité</a>
            <a href="https://shop.connectlink.fr/policies/terms-of-sale" target="_blank" rel="noopener noreferrer">CGV</a>
          </div>
          <div className="c-footer__flag">
            <FlagIcon /> Innovation Française Brevetée
          </div>
        </div>
      </div>
    </footer>
  );
}
