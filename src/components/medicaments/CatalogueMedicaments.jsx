import "../../styles/CatalogueMedicaments.css";
import { Link } from "react-router-dom";

import paracetamol from "../../assets/medicaments/paracetamol.png";
import amoxicilline from "../../assets/medicaments/amoxicilline.png";
import vitamineC from "../../assets/medicaments/vitamine-c.png";
import antipaludique from "../../assets/medicaments/antipaludique.png";
import creme from "../../assets/medicaments/creme.png";
import sirop from "../../assets/medicaments/sirop.png";

const medicaments = [
  {
    id: 1,
    nom: "Paracétamol 500 mg",
    categorie: "Antalgique",
    description: "Médicament utilisé pour soulager la douleur et la fièvre.",
    image: paracetamol,
  },
  {
    id: 2,
    nom: "Amoxicilline 500 mg",
    categorie: "Antibiotique",
    description: "Antibiotique indiqué dans certaines infections bactériennes.",
    image: amoxicilline,
  },
  {
    id: 3,
    nom: "Vitamine C 1000 mg",
    categorie: "Vitamine",
    description: "Complément alimentaire à base de vitamine C.",
    image: vitamineC,
  },
  {
    id: 4,
    nom: "Artéméther-Luméfantrine",
    categorie: "Antipaludique",
    description:
      "Association médicamenteuse utilisée dans le traitement du paludisme.",
    image: antipaludique,
  },
  {
    id: 5,
    nom: "Crème hydratante",
    categorie: "Dermatologie",
    description: "Produit destiné à l'hydratation de la peau.",
    image: creme,
  },
  {
    id: 6,
    nom: "Sirop contre la toux",
    categorie: "Antitussique",
    description: "Produit destiné à soulager certains symptômes de la toux.",
    image: sirop,
  },
];

function normaliserTexte(texte) {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function CatalogueMedicaments({ recherche }) {
  const medicamentsFiltres = medicaments.filter((medicament) => {
    const terme = normaliserTexte(recherche);

    return (
      normaliserTexte(medicament.nom).includes(terme) ||
      normaliserTexte(medicament.categorie).includes(terme)
    );
  });

  return (
    <section className="catalogue-medicaments">
      <div className="catalogue-header">
        <div>
          <span className="catalogue-label">NOTRE SÉLECTION</span>

          <h2>Catalogue des médicaments</h2>

          <p>
            Consultez les informations sur les différents médicaments.
          </p>
        </div>
      </div>

      {medicamentsFiltres.length > 0 ? (
        <div className="catalogue-grid">
          {medicamentsFiltres.map((medicament) => (
            <article className="medicament-card" key={medicament.id}>
              <img
                src={medicament.image}
                alt={medicament.nom}
                className="medicament-image"
              />

              <span className="medicament-categorie">
                {medicament.categorie}
              </span>

              <h3>{medicament.nom}</h3>

              <p>{medicament.description}</p>

              <Link
                to={`/medicaments/${medicament.id}`}
                className="medicament-details-link"
              >
                Voir les détails
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalogue-empty">
          <h3>Aucun médicament trouvé</h3>
          <p>
            Aucun médicament ne correspond à « {recherche} ».
            Essayez un autre nom.
          </p>
        </div>
      )}
    </section>
  );
}

export default CatalogueMedicaments;