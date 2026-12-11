import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  FileText,
  Pill,
  ShoppingBag,
  Bell,
  UserRound,
  LogOut,
  ArrowRight,
  Clock,
  CheckCircle,
  ClipboardList,
  Store,
  FileImage
} from "lucide-react";

import "../../Styles/EspacePharmacien.css";

function EspacePharmacien() {
  const navigate = useNavigate();

  const utilisateur = JSON.parse(
    localStorage.getItem("utilisateur") || "{}"
  );

  const [ordonnances, setOrdonnances] = useState([]);
  const [pharmacie, setPharmacie] = useState("");
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");
  const [photosParOrdonnance, setPhotosParOrdonnance] = useState({});

  const API_URL = "https://aizon-backend.vercel.app/api";

  // RÃ‰CUPÃ‰RER LES ORDONNANCES
  useEffect(() => {
    async function chargerOrdonnances() {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Veuillez vous connecter Ã  nouveau.");
        }

        const reponse = await fetch(
          `${API_URL}/ordonnances/pharmacien`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const donnees = await reponse.json();

        if (!reponse.ok) {
          throw new Error(
            donnees.message || "Impossible de rÃ©cupÃ©rer les demandes."
          );
        }

        setOrdonnances(donnees.ordonnances || []);
        setPharmacie(donnees.pharmacie || "");

      } catch (erreur) {
        setErreur(erreur.message);
      } finally {
        setChargement(false);
      }
    }

    chargerOrdonnances();
  }, []);

  // CHARGER LES PHOTOS DES ORDONNANCES
  useEffect(() => {
    let actif = true;
    const urlsCreees = [];

    async function chargerPhotos() {
      const token = localStorage.getItem("token");

      if (!token || ordonnances.length === 0) {
        setPhotosParOrdonnance({});
        return;
      }

      const resultat = {};

      for (const ordonnance of ordonnances) {
        resultat[ordonnance._id] = [];

        for (const photo of ordonnance.photos || []) {
          try {
            const reponse = await fetch(
              `${API_URL}/ordonnances/${ordonnance._id}/photos/${encodeURIComponent(photo.nom)}`,
              {
                headers: {
                  Authorization: `Bearer ${token}`
                }
              }
            );

            if (!reponse.ok) {
              continue;
            }

            const fichier = await reponse.blob();
            const url = URL.createObjectURL(fichier);

            urlsCreees.push(url);

            resultat[ordonnance._id].push({
              nom: photo.nom,
              url
            });

          } catch (erreur) {
            console.error("Erreur chargement photo :", erreur);
          }
        }
      }

      if (actif) {
        setPhotosParOrdonnance(resultat);
      }
    }

    chargerPhotos();

    return () => {
      actif = false;
      urlsCreees.forEach(url => URL.revokeObjectURL(url));
    };

  }, [ordonnances]);

  // CALCUL DES STATISTIQUES
  const demandesEnAttente = ordonnances.filter(
    ordonnance =>
      ordonnance.statut === "EnvoyÃ©e" ||
      ordonnance.statut === "En cours de traitement"
  ).length;

  const demandesRepondues = ordonnances.filter(
    ordonnance => ordonnance.statut === "RÃ©pondue"
  ).length;

  const commandesPretes = ordonnances.filter(
    ordonnance => ordonnance.statut === "PrÃªte Ã  retirer"
  ).length;

  // DÃ‰CONNEXION
  function gererDeconnexion() {
    localStorage.removeItem("token");
    localStorage.removeItem("utilisateur");
    navigate("/connexion");
  }

  return (
    <div className="pharmacien-dashboard">

      {/* MENU LATÃ‰RAL */}
      <aside className="pharmacien-sidebar">

        <Link to="/" className="pharmacien-logo">
          <span className="pharmacien-logo-icon">+</span>
          AIZON
        </Link>

        <p className="pharmacien-sidebar-label">
          MENU PRINCIPAL
        </p>

        <nav className="pharmacien-navigation">

          <Link
            to="/espace-pharmacien"
            className="pharmacien-nav-link active"
          >
            <LayoutDashboard size={19} />
            Tableau de bord
          </Link>

          <a href="#demandes" className="pharmacien-nav-link">
            <FileText size={19} />
            Demandes d'ordonnances
          </a>

          <button type="button" className="pharmacien-nav-link" disabled>
            <Pill size={19} />
            MÃ©dicaments
            <span className="pharmacien-coming-soon">BientÃ´t</span>
          </button>

          <button type="button" className="pharmacien-nav-link" disabled>
            <ShoppingBag size={19} />
            Commandes Ã  prÃ©parer
            <span className="pharmacien-coming-soon">BientÃ´t</span>
          </button>

          <button type="button" className="pharmacien-nav-link" disabled>
            <Bell size={19} />
            Notifications
            <span className="pharmacien-coming-soon">BientÃ´t</span>
          </button>

        </nav>

        <div className="pharmacien-sidebar-bottom">
          <button
            type="button"
            className="pharmacien-nav-link pharmacien-logout"
            onClick={gererDeconnexion}
          >
            <LogOut size={19} />
            DÃ©connexion
          </button>
        </div>

      </aside>

      {/* CONTENU PRINCIPAL */}
      <main className="pharmacien-main">

        {/* EN-TÃŠTE */}
        <header className="pharmacien-header">

          <div>
            <p className="pharmacien-breadcrumb">
              Espace pharmacien / Tableau de bord
            </p>
            <h1>Tableau de bord</h1>
          </div>

          <div className="pharmacien-profile">
            <div className="pharmacien-avatar">
              <UserRound size={22} />
            </div>

            <div>
              <strong>{utilisateur.nom || "Pharmacien"}</strong>
              <span>Pharmacien</span>
            </div>
          </div>

        </header>

        {/* BIENVENUE */}
        <section className="pharmacien-welcome">

          <div>
            <span className="pharmacien-welcome-tag">
              <Store size={16} />
              ESPACE PROFESSIONNEL
            </span>

            <h2>
              Bonjour {utilisateur.nom || "et bienvenue"} !
            </h2>

            <p>
              GÃ©rez les demandes d'ordonnances et accompagnez
              les patients de votre pharmacie.
            </p>

            <a href="#demandes" className="pharmacien-welcome-button">
              Consulter les demandes
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="pharmacien-welcome-icon">
            <Pill size={85} />
          </div>

        </section>

        {/* STATISTIQUES */}
        <section className="pharmacien-section">

          <div className="pharmacien-section-heading">
            <div>
              <h2>Vue d'ensemble</h2>
              <p>{pharmacie || "ActivitÃ© de votre pharmacie"}</p>
            </div>
          </div>

          <div className="pharmacien-statistiques">

            <div className="pharmacien-stat-card">
              <div className="pharmacien-stat-icon green-stat">
                <ClipboardList size={23} />
              </div>
              <div>
                <span>Demandes reÃ§ues</span>
                <h3>{ordonnances.length}</h3>
              </div>
            </div>

            <div className="pharmacien-stat-card">
              <div className="pharmacien-stat-icon orange-stat">
                <Clock size={23} />
              </div>
              <div>
                <span>En attente</span>
                <h3>{demandesEnAttente}</h3>
              </div>
            </div>

            <div className="pharmacien-stat-card">
              <div className="pharmacien-stat-icon blue-stat">
                <CheckCircle size={23} />
              </div>
              <div>
                <span>RÃ©pondues</span>
                <h3>{demandesRepondues}</h3>
              </div>
            </div>

            <div className="pharmacien-stat-card">
              <div className="pharmacien-stat-icon purple-stat">
                <ShoppingBag size={23} />
              </div>
              <div>
                <span>PrÃªtes Ã  retirer</span>
                <h3>{commandesPretes}</h3>
              </div>
            </div>

          </div>
        </section>

        {/* ACCÃˆS RAPIDES */}
        <section className="pharmacien-section">

          <div className="pharmacien-section-heading">
            <div>
              <h2>Mes services</h2>
              <p>AccÃ©dez rapidement Ã  vos activitÃ©s.</p>
            </div>
          </div>

          <div className="pharmacien-services-grid">

            <a href="#demandes" className="pharmacien-service-card">
              <div className="pharmacien-service-icon green-stat">
                <FileText size={25} />
              </div>
              <h3>Demandes d'ordonnances</h3>
              <p>Consultez les ordonnances envoyÃ©es par les patients.</p>
              <span>Consulter <ArrowRight size={16} /></span>
            </a>

            <div className="pharmacien-service-card">
              <div className="pharmacien-service-icon blue-stat">
                <Pill size={25} />
              </div>
              <h3>Gestion des mÃ©dicaments</h3>
              <p>GÃ©rez les mÃ©dicaments, les prix et les disponibilitÃ©s.</p>
              <span className="pharmacien-service-status">
                BientÃ´t disponible
              </span>
            </div>

            <div className="pharmacien-service-card">
              <div className="pharmacien-service-icon orange-stat">
                <ShoppingBag size={25} />
              </div>
              <h3>Commandes Ã  prÃ©parer</h3>
              <p>Retrouvez les mÃ©dicaments rÃ©servÃ©s par les patients.</p>
              <span className="pharmacien-service-status">
                BientÃ´t disponible
              </span>
            </div>

            <div className="pharmacien-service-card">
              <div className="pharmacien-service-icon purple-stat">
                <Bell size={25} />
              </div>
              <h3>Notifications</h3>
              <p>Suivez les nouvelles demandes et les activitÃ©s.</p>
              <span className="pharmacien-service-status">
                BientÃ´t disponible
              </span>
            </div>

          </div>
        </section>

        {/* DERNIÃˆRES DEMANDES */}
        <section className="pharmacien-section" id="demandes">

          <div className="pharmacien-section-heading">
            <div>
              <h2>DerniÃ¨res demandes</h2>
              <p>Les ordonnances transmises Ã  votre pharmacie.</p>
            </div>
          </div>

          {chargement && (
            <div className="pharmacien-message">
              Chargement des demandes...
            </div>
          )}

          {erreur && (
            <div className="pharmacien-erreur">
              {erreur}
            </div>
          )}

          {!chargement && !erreur && ordonnances.length === 0 && (
            <div className="pharmacien-vide">
              <ClipboardList size={42} />
              <h3>Aucune demande pour le moment</h3>
              <p>
                Les nouvelles ordonnances envoyÃ©es Ã  votre
                pharmacie apparaÃ®tront ici.
              </p>
            </div>
          )}

          {!chargement && !erreur && ordonnances.length > 0 && (

            <div className="pharmacien-liste">

              {ordonnances.map(ordonnance => (

                <div
                  className="pharmacien-ordonnance-card"
                  key={ordonnance._id}
                >

                  <div className="pharmacien-ordonnance-haut">

                    <div className="pharmacien-ordonnance-icone">
                      <FileImage size={24} />
                    </div>

                    <div className="pharmacien-ordonnance-titre">
                      <h3>Demande d'ordonnance</h3>
                      <span>RÃ©fÃ©rence : {ordonnance._id}</span>
                    </div>

                    <span className="pharmacien-statut">
                      {ordonnance.statut}
                    </span>

                  </div>

                  <div className="pharmacien-ordonnance-infos">

                    <p>
                      <FileImage size={17} />
                      {ordonnance.photos?.length || 0} photo(s)
                    </p>

                    <p>
                      <Clock size={17} />
                      {new Date(ordonnance.createdAt).toLocaleString("fr-FR")}
                    </p>

                  </div>

                  {/* PHOTOS DE L'ORDONNANCE */}
                  <div className="pharmacien-photos">

                    <h4>Photos de l'ordonnance</h4>

                    <div className="pharmacien-photos-grid">

                      {(photosParOrdonnance[ordonnance._id] || []).map(
                        (photo, index) => (
                          <a
                            href={photo.url}
                            target="_blank"
                            rel="noreferrer"
                            key={photo.nom}
                            className="pharmacien-photo"
                          >
                            <img
                              src={photo.url}
                              alt={`Ordonnance ${index + 1}`}
                            />
                          </a>
                        )
                      )}

                    </div>

                    {ordonnance.photos?.length > 0 &&
                      !photosParOrdonnance[ordonnance._id]?.length && (
                        <p>Chargement des photos...</p>
                      )}

                  </div>

                </div>
              ))}

            </div>
          )}

        </section>

        <footer className="pharmacien-footer">
          Â© 2026 AIZON â€” Votre santÃ©, Ã  proximitÃ©.
        </footer>

      </main>
    </div>
  );
}

export default EspacePharmacien;
