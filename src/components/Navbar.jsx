import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Plus, Menu, X } from "lucide-react";
import "../Styles/Navbar.css";

function Navbar() {
  const [menuOuvert, setMenuOuvert] = useState(false);

  const fermerMenu = () => {
    setMenuOuvert(false);
  };

  return (
    <header className="navbar">

      {/* LOGO */}
      <Link to="/" className="navbar-brand" onClick={fermerMenu}>
        <span className="navbar-logo">
          <Plus size={25} strokeWidth={3} />
        </span>
        <span>AIZON</span>
      </Link>

      {/* NAVIGATION ORDINATEUR */}
      <nav className="navbar-links">
        <NavLink to="/" end>Accueil</NavLink>
        <NavLink to="/pharmacies">Pharmacies</NavLink>
        <NavLink to="/medicaments">MÃ©dicaments</NavLink>
        <NavLink to="/apropos">Ã€ propos</NavLink>
      </nav>

      {/* ACTIONS ORDINATEUR */}
      <div className="navbar-actions">
        <Link to="/connexion" className="login-link">
          Connexion
        </Link>

        <Link to="/inscription" className="register-btn">
          S'inscrire
        </Link>
      </div>

      {/* BOUTON HAMBURGER */}
      <button
        className="menu-button"
        onClick={() => setMenuOuvert(!menuOuvert)}
        aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={menuOuvert}
      >
        {menuOuvert ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* MENU MOBILE */}
      {menuOuvert && (
        <nav className="mobile-menu">

          <NavLink to="/" end onClick={fermerMenu}>
            Accueil
          </NavLink>

          <NavLink to="/pharmacies" onClick={fermerMenu}>
            Pharmacies
          </NavLink>

          <NavLink to="/medicaments" onClick={fermerMenu}>
            MÃ©dicaments
          </NavLink>

          <NavLink to="/apropos" onClick={fermerMenu}>
            Ã€ propos
          </NavLink>

          <div className="mobile-menu-actions">
            <Link to="/connexion" onClick={fermerMenu}>
              Connexion
            </Link>

            <Link
              to="/inscription"
              className="mobile-register-btn"
              onClick={fermerMenu}
            >
              S'inscrire
            </Link>
          </div>

        </nav>
      )}

    </header>
  );
}

export default Navbar;
