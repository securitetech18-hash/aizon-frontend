import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import { MapPin, Phone, Clock, ArrowLeft, Navigation } from "lucide-react";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import "../../Styles/DetailsPharmacie.css";

import cristal from "../../assets/cristal.png";
import menontin from "../../assets/menontin.png";
import saintMichel from "../../assets/saint-michel.png";

function DetailsPharmacie() {
  const { id } = useParams();

  const [pharmacie, setPharmacie] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  // RÃ‰CUPÃ‰RER LES DÃ‰TAILS DE LA PHARMACIE
  useEffect(() => {
    async function chargerPharmacie() {
      try {
        setChargement(true);
        setErreur("");

        const reponse = await fetch(
          `https://aizon-backend.vercel.app/api/pharmacies/${id}`,
        );

        const donnees = await reponse.json();

        if (!reponse.ok) {
          throw new Error(
            donnees.message || "Impossible de rÃ©cupÃ©rer cette pharmacie.",
          );
        }

        setPharmacie(donnees.pharmacie);
      } catch (erreur) {
        setErreur(erreur.message);
      } finally {
        setChargement(false);
      }
    }

    chargerPharmacie();
  }, [id]);

  // AFFICHER L'IMAGE CORRESPONDANT Ã€ LA PHARMACIE
  function obtenirImage(nom) {
    const nomPharmacie = (nom || "").toLowerCase();

    if (nomPharmacie.includes("cristal")) {
      return cristal;
    }

    if (nomPharmacie.includes("menontin")) {
      return menontin;
    }

    if (nomPharmacie.includes("saint-michel")) {
      return saintMichel;
    }

    return cristal;
  }

  // COORDONNÃ‰ES UTILISÃ‰ES DANS LA CARTE
  function obtenirCoordonnees(nom) {
    const nomPharmacie = (nom || "").toLowerCase();

    if (nomPharmacie.includes("cristal")) {
      return [6.3703, 2.3912];
    }

    if (nomPharmacie.includes("menontin")) {
      return [6.383, 2.39];
    }

    if (nomPharmacie.includes("saint-michel")) {
      return [6.365, 2.425];
    }

    return null;
  }

  // CHARGEMENT
  if (chargement) {
    return (
      <>
        <Navbar />
        <main className="details-pharmacie">
          <p>Chargement des informations de la pharmacie...</p>
        </main>
        <Footer />
      </>
    );
  }

  // ERREUR OU PHARMACIE INTROUVABLE
  if (erreur || !pharmacie) {
    return (
      <>
        <Navbar />

        <main className="details-pharmacie">
          <div className="pharmacie-not-found">
            <h2>Pharmacie introuvable</h2>
            <p>{erreur || "Cette pharmacie n'existe pas."}</p>

            <Link to="/pharmacies">Retour aux pharmacies</Link>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  const image = obtenirImage(pharmacie.nom);
  const coordonnees = obtenirCoordonnees(pharmacie.nom);

  const adresse =
    pharmacie.adresse ||
    [pharmacie.quartier, pharmacie.ville, "BÃ©nin"].filter(Boolean).join(", ");

  const statut = (pharmacie.statut || "").toLowerCase();
  const estOuverte = statut === "ouverte";

  const telephone = pharmacie.telephone || "";

  return (
    <>
      <Navbar />

      <main className="details-pharmacie">
        <section className="details-header">
          <Link to="/pharmacies" className="back-link">
            <ArrowLeft size={17} />
            Retour aux pharmacies
          </Link>

          <p className="details-label">INFORMATIONS SUR LA PHARMACIE</p>

          <h1>{pharmacie.nom}</h1>

          <p className="details-address">
            <MapPin size={18} />
            {adresse}
          </p>
        </section>

        <section className="details-content">
          <div className="details-main">
            <div className="details-image">
              <img src={image} alt={pharmacie.nom} />
            </div>

            <div className="details-card">
              <h2>Ã€ propos de la pharmacie</h2>

              <p>
                Retrouvez toutes les informations utiles sur cette pharmacie et
                ses services.
              </p>
            </div>

            <div className="details-card">
              <h2>
                <Clock size={19} />
                Horaires d'ouverture
              </h2>

              <div className="opening-hours">
                <div className="opening-hour">
                  <span>Horaires</span>
                  <strong>Non renseignÃ©s</strong>
                </div>
              </div>
            </div>

            <div className="details-card">
              <h2>
                <Phone size={19} />
                CoordonnÃ©es
              </h2>

              <p>{adresse}</p>

              <p>TÃ©lÃ©phone : {telephone || "Non renseignÃ©"}</p>

              {telephone && (
                <a href={`tel:${telephone}`}>Appeler la pharmacie</a>
              )}
            </div>
          </div>

          <aside className="details-sidebar">
            <div className="details-card">
              <h2>Statut actuel</h2>

              <span
                className={
                  estOuverte ? "pharmacy-status open" : "pharmacy-status closed"
                }
              >
                {estOuverte ? "Ouverte" : "FermÃ©e"}
              </span>
            </div>

            <div className="details-card">
              <h2>Localisation</h2>

              <p>
                {pharmacie.quartier}, {pharmacie.ville}
              </p>

              <div className="pharmacy-map">
                {coordonnees ? (
                  <MapContainer
                    center={coordonnees}
                    zoom={15}
                    scrollWheelZoom={false}
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <Marker position={coordonnees}>
                      <Popup>{pharmacie.nom}</Popup>
                    </Marker>
                  </MapContainer>
                ) : (
                  <p>Localisation non disponible pour le moment.</p>
                )}
              </div>

              {coordonnees && (
                <a
                  href={`https://www.google.com/maps?q=${coordonnees[0]},${coordonnees[1]}`}
                  target="_blank"
                  rel="noreferrer"
                  className="directions-link"
                >
                  <Navigation size={17} />
                  Voir l'itinÃ©raire
                </a>
              )}
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default DetailsPharmacie;

