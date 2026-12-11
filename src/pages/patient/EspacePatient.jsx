import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  MapPin,
  Pill,
  FileText,
  ShoppingBag,
  UserRound,
  LogOut,
  ArrowRight,
  Search,
  HeartPulse,
} from "lucide-react";

import "../../Styles/EspacePatient.css";

function EspacePatient() {
  const navigate = useNavigate();

  // RÃ©cupÃ©rer les informations du patient connectÃ©
  const utilisateur = JSON.parse(localStorage.getItem("utilisateur") || "{}");

  // DÃ©connexion
  function gererDeconnexion() {
    localStorage.removeItem("token");
    localStorage.removeItem("utilisateur");
    navigate("/connexion");
  }

  return (
    <div className="patient-dashboard">
      {/* MENU LATÃ‰RAL */}
      <aside className="patient-sidebar">
        <Link to="/" className="patient-logo">
          <span className="patient-logo-icon">+</span>
          AIZON
        </Link>

        <p className="sidebar-label">MENU PRINCIPAL</p>

        <nav className="patient-navigation">
          <Link to="/espace-patient" className="patient-nav-link active">
            <LayoutDashboard size={19} />
            Tableau de bord
          </Link>

          <Link to="/pharmacies" className="patient-nav-link">
            <MapPin size={19} />
            Pharmacies
          </Link>

          <Link to="/medicaments" className="patient-nav-link">
            <Pill size={19} />
            MÃ©dicaments
          </Link>

          <Link to="/espace-patient/ordonnances" className="patient-nav-link">
            <FileText size={19} />
            Mes ordonnances
          </Link>

          <button type="button" className="patient-nav-link" disabled>
            <ShoppingBag size={19} />
            Mes commandes
            <span className="patient-coming-soon">BientÃ´t</span>
          </button>
        </nav>

        <div className="patient-sidebar-bottom">
          <button
            type="button"
            className="patient-nav-link logout-link"
            onClick={gererDeconnexion}
          >
            <LogOut size={19} />
            DÃ©connexion
          </button>
        </div>
      </aside>

      {/* CONTENU PRINCIPAL */}
      <main className="patient-main">
        {/* EN-TÃŠTE */}
        <header className="patient-header">
          <div>
            <p className="patient-breadcrumb">
              Espace patient / Tableau de bord
            </p>
            <h1>Tableau de bord</h1>
          </div>

          <div className="patient-profile">
            <div className="patient-avatar">
              <UserRound size={22} />
            </div>

            <div>
              <strong>{utilisateur.nom || "Patient"}</strong>
              <span>Patient</span>
            </div>
          </div>
        </header>

        {/* BIENVENUE */}
        <section className="patient-welcome">
          <div>
            <span className="patient-welcome-tag">
              <HeartPulse size={16} />
              Votre santÃ©, notre prioritÃ©
            </span>

            <h2>Bonjour {utilisateur.nom || "et bienvenue"} !</h2>

            <p>
              Retrouvez facilement les pharmacies et les mÃ©dicaments dont vous
              avez besoin.
            </p>

            <Link to="/pharmacies" className="patient-welcome-button">
              Trouver une pharmacie
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="patient-welcome-icon">
            <HeartPulse size={90} />
          </div>
        </section>

        {/* ACCÃˆS RAPIDES */}
        <section className="patient-section">
          <div className="patient-section-heading">
            <div>
              <h2>Mes services</h2>
              <p>Que souhaitez-vous faire aujourd'hui ?</p>
            </div>
          </div>

          <div className="patient-services-grid">
            <Link to="/pharmacies" className="patient-service-card">
              <div className="patient-service-icon green-icon">
                <MapPin size={25} />
              </div>

              <h3>Pharmacies</h3>
              <p>Consultez les pharmacies disponibles prÃ¨s de vous.</p>

              <span>
                Explorer <ArrowRight size={16} />
              </span>
            </Link>

            <Link to="/medicaments" className="patient-service-card">
              <div className="patient-service-icon blue-icon">
                <Pill size={25} />
              </div>

              <h3>MÃ©dicaments</h3>
              <p>Recherchez les mÃ©dicaments et consultez le catalogue.</p>

              <span>
                Explorer <ArrowRight size={16} />
              </span>
            </Link>

            <Link
              to="/espace-patient/ordonnances"
              className="patient-service-card"
            >
              <div className="patient-service-icon orange-icon">
                <FileText size={25} />
              </div>

              <h3>Mes ordonnances</h3>

              <p>
                Envoyez vos ordonnances et suivez les rÃ©ponses des pharmacies.
              </p>

              <span>
                Consulter <ArrowRight size={16} />
              </span>
            </Link>

            <div className="patient-service-card service-disabled">
              <div className="patient-service-icon purple-icon">
                <ShoppingBag size={25} />
              </div>

              <h3>Mes commandes</h3>
              <p>Suivez vos demandes de rÃ©servation de mÃ©dicaments.</p>

              <span className="service-status">BientÃ´t disponible</span>
            </div>
          </div>
        </section>

        {/* RECHERCHE RAPIDE */}
        <section className="patient-search-section">
          <div className="patient-search-content">
            <div>
              <h2>Vous cherchez un mÃ©dicament ?</h2>
              <p>AccÃ©dez directement Ã  notre catalogue de mÃ©dicaments.</p>
            </div>

            <Link to="/medicaments" className="patient-search-button">
              <Search size={18} />
              Rechercher
            </Link>
          </div>
        </section>

        <footer className="patient-footer">
          Â© 2026 AIZON â€” Votre santÃ©, Ã  proximitÃ©.
        </footer>
      </main>
    </div>
  );
}

export default EspacePatient;

