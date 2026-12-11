import { useEffect, useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import "../Styles/Pharmacies.css";
import { Link } from "react-router-dom";

import cristal from "../assets/cristal.png";
import menontin from "../assets/menontin.png";
import saintMichel from "../assets/saint-michel.png";

function Pharmacies() {
  const [pharmacies, setPharmacies] = useState([]);

  useEffect(() => {
    async function chargerPharmacies() {
      try {
        const reponse = await fetch("https://aizon-backend.vercel.app/api/pharmacies");
        const donnees = await reponse.json();

        if (reponse.ok) {
          setPharmacies(donnees.pharmacies);
        }
      } catch (erreur) {
        console.error("Erreur de rÃ©cupÃ©ration :", erreur);
      }
    }

    chargerPharmacies();
  }, []);

  function obtenirImage(nom) {
    if (nom.includes("Cristal")) return cristal;
    if (nom.includes("Menontin")) return menontin;
    if (nom.includes("Saint-Michel")) return saintMichel;

    return cristal;
  }

  return (
    <section className="pharmacies-section" id="pharmacies">
      <div className="pharmacies-heading">
        <div>
          <p className="section-subtitle">Ã€ PROXIMITÃ‰ DE VOUS</p>
          <h2>Pharmacies Ã  proximitÃ©</h2>
          <p className="section-description">
            Trouvez rapidement une pharmacie prÃ¨s de votre position.
          </p>
        </div>

        <Link to="/pharmacies" className="all-pharmacies">
          Voir toutes les pharmacies
        </Link>
      </div>

      <div className="pharmacies-grid">
        {pharmacies.map((pharmacie) => (
          <article className="pharmacy-card" key={pharmacie._id}>
            <div className="pharmacy-header">
              <img
                src={obtenirImage(pharmacie.nom)}
                alt={pharmacie.nom}
              />
            </div>

            <div className="pharmacy-body">
              <span
                className={
                  pharmacie.statut === "ouverte"
                    ? "status-open"
                    : "status-closed"
                }
              >
                {pharmacie.statut === "ouverte" ? "Ouverte" : "FermÃ©e"}
              </span>

              <h3>{pharmacie.nom}</h3>

              <p className="pharmacy-address">
                <MapPin size={16} />
                {pharmacie.quartier}, {pharmacie.ville}
              </p>
            </div>

            <div className="pharmacy-footer">
              <span className="pharmacy-distance">
                <Navigation size={15} />
                {pharmacie.ville}
              </span>

              <Link
                to={`/pharmacies/${pharmacie._id}`}
                className="pharmacie-button"
              >
                Voir la pharmacie
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Pharmacies;
