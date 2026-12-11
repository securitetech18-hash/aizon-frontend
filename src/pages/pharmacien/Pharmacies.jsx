import { useEffect, useState } from "react";
import { Search, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "../../styles/PharmaciesPage.css";

import cristal from "../../assets/cristal.png";
import menontin from "../../assets/menontin.png";
import saintMichel from "../../assets/saint-michel.png";

function Pharmacies() {
  const navigate = useNavigate();

  const [pharmacies, setPharmacies] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  const [nomSaisi, setNomSaisi] = useState("");
  const [lieuSaisi, setLieuSaisi] = useState("");

  const [rechercheNom, setRechercheNom] = useState("");
  const [rechercheLieu, setRechercheLieu] = useState("");

  const [ville, setVille] = useState("");
  const [statut, setStatut] = useState("");

  // RÉCUPÉRER LES PHARMACIES DEPUIS LE BACKEND
  useEffect(() => {
    async function chargerPharmacies() {
      try {
        const reponse = await fetch("http://localhost:5000/api/pharmacies");

        const donnees = await reponse.json();

        if (!reponse.ok) {
          throw new Error(
            donnees.message || "Impossible de récupérer les pharmacies.",
          );
        }

        setPharmacies(donnees.pharmacies || []);
      } catch (erreur) {
        setErreur(erreur.message);
      } finally {
        setChargement(false);
      }
    }

    chargerPharmacies();
  }, []);

  // ASSOCIER CHAQUE PHARMACIE À SON IMAGE LOCALE
  function obtenirImage(pharmacie) {
    const nom = (pharmacie.nom || "").toLowerCase();

    if (nom.includes("cristal")) {
      return cristal;
    }

    if (nom.includes("menontin")) {
      return menontin;
    }

    if (nom.includes("saint-michel")) {
      return saintMichel;
    }

    return cristal;
  }

  // FILTRER LES PHARMACIES
  const pharmaciesFiltrees = pharmacies.filter((pharmacie) => {
    const nom = (pharmacie.nom || "").toLowerCase();
    const quartier = (pharmacie.quartier || "").toLowerCase();
    const villePharmacie = (pharmacie.ville || "").toLowerCase();
    const statutPharmacie = (pharmacie.statut || "").toLowerCase();

    const correspondNom = nom.includes(rechercheNom.toLowerCase());

    const correspondLieu =
      quartier.includes(rechercheLieu.toLowerCase()) ||
      villePharmacie.includes(rechercheLieu.toLowerCase());

    const correspondVille = !ville || villePharmacie === ville;

    const correspondStatut = !statut || statutPharmacie === statut;

    return (
      correspondNom && correspondLieu && correspondVille && correspondStatut
    );
  });

  return (
    <>
      <Navbar />

      <main className="pharmacies-page">
        <section className="pharmacies-hero">
          <div className="pharmacies-hero-content">
            <p className="pharmacies-label">NOTRE RÉSEAU DE PHARMACIES</p>

            <h1>
              Trouvez une pharmacie <br />
              près de chez vous.
            </h1>

            <p className="pharmacies-intro">
              Découvrez les pharmacies autour de vous et accédez facilement à
              leurs informations.
            </p>
          </div>
        </section>

        <section className="pharmacies-search">
          <div className="search-input">
            <Search size={20} />
            <input
              type="text"
              placeholder="Rechercher une pharmacie..."
              value={nomSaisi}
              onChange={(e) => setNomSaisi(e.target.value)}
            />
          </div>

          <div className="location-input">
            <MapPin size={20} />
            <input
              type="text"
              placeholder="Ville ou quartier"
              value={lieuSaisi}
              onChange={(e) => setLieuSaisi(e.target.value)}
            />
          </div>

          <button
            type="button"
            className="search-button"
            onClick={() => {
              setRechercheNom(nomSaisi.trim());
              setRechercheLieu(lieuSaisi.trim());
            }}
          >
            Rechercher
          </button>
        </section>

        <section className="pharmacies-filters">
          <div className="filters-title">
            <h2>Pharmacies à proximité</h2>
            <p>Explorez les pharmacies disponibles près de vous.</p>
          </div>

          <div className="filters-options">
            <select value={ville} onChange={(e) => setVille(e.target.value)}>
              <option value="">Toutes les villes</option>
              <option value="cotonou">Cotonou</option>
              <option value="abomey-calavi">Abomey-Calavi</option>
              <option value="porto-novo">Porto-Novo</option>
            </select>

            <select value={statut} onChange={(e) => setStatut(e.target.value)}>
              <option value="">Tous les statuts</option>
              <option value="ouverte">Ouverte maintenant</option>
              <option value="fermee">Fermée</option>
            </select>
          </div>
        </section>

        <section className="pharmacies-list">
          {chargement && <p>Chargement des pharmacies...</p>}

          {!chargement && erreur && <p>{erreur}</p>}

          {!chargement && !erreur && pharmaciesFiltrees.length === 0 && (
            <p>Aucune pharmacie trouvée.</p>
          )}

          {!chargement &&
            !erreur &&
            pharmaciesFiltrees.map((pharmacie) => {
              const estOuverte =
                (pharmacie.statut || "").toLowerCase() === "ouverte";

              const estFermee =
                (pharmacie.statut || "").toLowerCase() === "fermee";

              return (
                <div className="pharmacy-card" key={pharmacie._id}>
                  <img src={obtenirImage(pharmacie)} alt={pharmacie.nom} />

                  <div className="pharmacy-info">
                    {estOuverte && (
                      <span className="pharmacy-status open">Ouverte</span>
                    )}

                    {estFermee && (
                      <span className="pharmacy-status closed">Fermée</span>
                    )}

                    {!estOuverte && !estFermee && (
                      <span className="pharmacy-status">
                        Statut non renseigné
                      </span>
                    )}

                    <h3>{pharmacie.nom}</h3>

                    <p>
                      <MapPin size={16} />
                      {pharmacie.quartier}, {pharmacie.ville}
                    </p>

                    <button
                      type="button"
                      onClick={() => navigate(`/pharmacies/${pharmacie._id}`)}
                    >
                      Voir les détails
                    </button>
                  </div>
                </div>
              );
            })}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Pharmacies;
