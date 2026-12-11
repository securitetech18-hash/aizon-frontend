import { useSearchParams, Link } from "react-router-dom";
import { MapPin, Navigation, ArrowRight } from "lucide-react";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import cristal from "../../assets/cristal.png";
import menontin from "../../assets/menontin.png";
import saintMichel from "../../assets/saint-michel.png";

import "../../Styles/ResultatsRecherche.css";

// Pharmacies de dÃ©monstration
const pharmacies = [
  {
    id: 1,
    nom: "Pharmacie Cristal",
    quartier: "Agla, Cotonou",
    distance: "1,2 km",
    image: cristal,
    medicaments: [1, 2, 4, 6],
  },
  {
    id: 2,
    nom: "Pharmacie MÃ©nontin",
    quartier: "Haie Vive, Cotonou",
    distance: "2,5 km",
    image: menontin,
    medicaments: [1, 3, 5, 6],
  },
  {
    id: 3,
    nom: "Pharmacie Saint-Michel",
    quartier: "Saint-Michel, Cotonou",
    distance: "3,1 km",
    image: saintMichel,
    medicaments: [3, 4],
  },
];

// Catalogue des mÃ©dicaments
const medicaments = [
  { id: 1, nom: "ParacÃ©tamol 500 mg" },
  { id: 2, nom: "Amoxicilline 500 mg" },
  { id: 3, nom: "Vitamine C 1000 mg" },
  { id: 4, nom: "ArtÃ©mÃ©ther-LumÃ©fantrine" },
  { id: 5, nom: "CrÃ¨me hydratante" },
  { id: 6, nom: "Sirop contre la toux" },
];

// Normaliser le texte pour ignorer les accents et les majuscules
function normaliserTexte(texte) {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function ResultatsRecherche() {
  const [searchParams] = useSearchParams();

  const recherche = searchParams.get("medicament") || "";

  // Rechercher le mÃ©dicament
  const medicament = medicaments.find((item) =>
    normaliserTexte(item.nom).includes(normaliserTexte(recherche))
  );

  // Filtrer les pharmacies correspondantes
  const pharmaciesCorrespondantes = medicament
    ? pharmacies.filter((pharmacie) =>
        pharmacie.medicaments.includes(medicament.id)
      )
    : [];

  return (
    <>
      <Navbar />

      <main className="resultats-page">

        <section className="resultats-header">
          <span>RÃ‰SULTATS DE RECHERCHE</span>

          <h1>Recherche : {recherche}</h1>

          <p>
            Retrouvez les pharmacies associÃ©es Ã  votre mÃ©dicament.
          </p>
        </section>

        <section className="resultats-content">

          <div className="resultats-heading">
            <h2>Pharmacies correspondantes</h2>

            <span>
              {pharmaciesCorrespondantes.length} rÃ©sultat(s)
            </span>
          </div>

          {pharmaciesCorrespondantes.length > 0 ? (

            <div className="resultats-grid">

              {pharmaciesCorrespondantes.map((pharmacie) => (

                <article className="resultat-card" key={pharmacie.id}>

                  <img
                    src={pharmacie.image}
                    alt={pharmacie.nom}
                  />

                  <div className="resultat-card-body">

                    <span className="disponibilite">
                      DisponibilitÃ© Ã  confirmer
                    </span>

                    <h3>{pharmacie.nom}</h3>

                    <p>
                      <MapPin size={16} />
                      {pharmacie.quartier}
                    </p>

                    <span className="resultat-distance">
                      <Navigation size={15} />
                      {pharmacie.distance}
                    </span>

                    <Link to={`/pharmacies/${pharmacie.id}`}>
                      Voir la pharmacie
                      <ArrowRight size={16} />
                    </Link>

                  </div>

                </article>

              ))}

            </div>

          ) : (

            <div className="aucun-resultat">

              <h3>Aucune pharmacie trouvÃ©e</h3>

              <p>
                {recherche
                  ? "Nous n'avons pas trouvÃ© de pharmacie associÃ©e Ã  ce mÃ©dicament dans notre dÃ©monstration."
                  : "Veuillez saisir le nom d'un mÃ©dicament pour effectuer une recherche."}
              </p>

              <Link to="/medicaments">
                Consulter le catalogue
              </Link>

            </div>

          )}

        </section>

      </main>

      <Footer />
    </>
  );
}

export default ResultatsRecherche;
