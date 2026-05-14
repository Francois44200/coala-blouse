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
              La blouse de transfert qui protège<br />celles et ceux qui aident.
            </p>
            <p className="c-footer__by">
              Conçu &amp; fabriqué en France par{" "}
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
              <Link to="/la-blouse-coala#specs">Spécifications</Link>
            </div>
            <div className="c-footer__col">
              <h4>Parcours</h4>
              <a href="https://shop.connectlink.fr" target="_blank" rel="noopener noreferrer">
                Commander en ligne
              </a>
              <Link to="/j-equipe-une-equipe">Espace professionnels</Link>
              <Link to="/devis">Demander un devis</Link>
              <Link to="/facture-aides-subventions">Facture &amp; subventions</Link>
              <Link to="/questions-sur-coala">Questions sur COALA</Link>
            </div>
            <div className="c-footer__col">
              <h4>Entreprise</h4>
              <Link to="/a-propos">À propos de Connect Link</Link>
              <Link to="/actualites">Actualités</Link>
              <Link to="/a-propos#partenaires">Devenir partenaire</Link>
              <Link to="/a-propos#presse">Espace presse</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div className="c-footer__col">
              <h4>Suivez-nous</h4>
              <Link to="/vu-sur-instagram">Instagram</Link>
              <a href="#" aria-label="TikTok">TikTok</a>
              <a href="#" aria-label="LinkedIn">LinkedIn</a>
              <a href="#" aria-label="YouTube">YouTube</a>
            </div>
          </div>
        </div>

        <div className="c-footer__bottom">
          <div className="c-footer__legal">
            <span>© 2025 Connect Link · COALA®</span>
            <Link to="/mentions-legales">Mentions légales</Link>
            <Link to="/politique-confidentialite">Politique de confidentialité</Link>
            <Link to="/cgv">CGV</Link>
          </div>
          <div className="c-footer__flag">
            <FlagIcon /> Made in France · Roubaix
          </div>
        </div>
      </div>
    </footer>
  );
}
