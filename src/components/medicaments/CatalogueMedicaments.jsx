import "../../Styles/CatalogueMedicaments.css";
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
    nom: "ParacÃ©tamol 500 mg",
    categorie: "Antalgique",
    description: "MÃ©dicament utilisÃ© pour soulager la douleur et la fiÃ¨vre.",
    image: paracetamol,
  },
  {
    id: 2,
    nom: "Amoxicilline 500 mg",
    categorie: "Antibiotique",
    description: "Antibiotique indiquÃ© dans certaines infections bactÃ©riennes.",
    image: amoxicilline,
  },
  {
    id: 3,
    nom: "Vitamine C 1000 mg",
    categorie: "Vitamine",
    description: "ComplÃ©ment alimentaire Ã  base de vitamine C.",
    image: vitamineC,
  },
  {
    id: 4,
    nom: "ArtÃ©mÃ©ther-LumÃ©fantrine",
    categorie: "Antipaludique",
    description:
      "Association mÃ©dicamenteuse utilisÃ©e dans le traitement du paludisme.",
    image: antipaludique,
  },
  {
    id: 5,
    nom: "CrÃ¨me hydratante",
    categorie: "Dermatologie",
    description: "Produit destinÃ© Ã  l'hydratation de la peau.",
    image: creme,
  },
  {
    id: 6,
    nom: "Sirop contre la toux",
    categorie: "Antitussique",
    description: "Produit destinÃ© Ã  soulager certains symptÃ´mes de la toux.",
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
          <span className="catalogue-label">NOTRE SÃ‰LECTION</span>

          <h2>Catalogue des mÃ©dicaments</h2>

          <p>
            Consultez les informations sur les diffÃ©rents mÃ©dicaments.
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
                Voir les dÃ©tails
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalogue-empty">
          <h3>Aucun mÃ©dicament trouvÃ©</h3>
          <p>
            Aucun mÃ©dicament ne correspond Ã  Â« {recherche} Â».
            Essayez un autre nom.
          </p>
        </div>
      )}
    </section>
  );
}

export default CatalogueMedicaments;
