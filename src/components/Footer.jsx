import "../Styles/Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* IDENTITÉ */}
        <div className="footer-brand">
          <h2>AIZON</h2>
          <p>
            Trouvez facilement les pharmacies autour de vous. Votre santé, notre
            priorité.
          </p>
        </div>

        {/* NAVIGATION */}
        <div className="footer-links">
          <h3>Navigation</h3>
          <Link to="/">Accueil</Link>
          <Link to="/pharmacies">Pharmacies</Link>
          <Link to="/apropos">À propos</Link>
          <Link to="/medicaments">Médicaments</Link>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h3>Nous contacter</h3>
          <p>Une question ? Un besoin d'information ?</p>
          <a href="mailto:contact@aizon.com">Nous écrire</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 AIZON. Tous droits réservés.</p>
        <p>Faciliter l'accès aux pharmacies.</p>
      </div>
    </footer>
  );
}

export default Footer;
