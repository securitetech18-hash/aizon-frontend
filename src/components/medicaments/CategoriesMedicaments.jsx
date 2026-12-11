import { Link } from "react-router-dom";
import "../../Styles/CategoriesMedicaments.css";

const categories = [
  {
    id: 1,
    nom: "Antalgiques",
    description: "MÃ©dicaments contre la douleur.",
    filtre: "Antalgique",
  },
  {
    id: 2,
    nom: "Antibiotiques",
    description: "MÃ©dicaments contre certaines infections bactÃ©riennes.",
    filtre: "Antibiotique",
  },
  {
    id: 3,
    nom: "Vitamines",
    description: "Vitamines et complÃ©ments alimentaires.",
    filtre: "Vitamine",
  },
  {
    id: 4,
    nom: "Antipaludiques",
    description: "MÃ©dicaments utilisÃ©s contre le paludisme.",
    filtre: "Antipaludique",
  },
  {
    id: 5,
    nom: "Dermatologie",
    description: "Produits et soins pour la peau.",
    filtre: "Dermatologie",
  },
  {
    id: 6,
    nom: "Antitussifs",
    description: "MÃ©dicaments contre la toux.",
    filtre: "Antitussique",
  },
];

function CategoriesMedicaments() {
  return (
    <section className="categories-medicaments">
      <div className="categories-header">
        <div>
          <span className="categories-label">EXPLORER</span>
          <h2>Parcourir par catÃ©gorie</h2>
          <p>
            Retrouvez plus facilement les mÃ©dicaments selon leur catÃ©gorie.
          </p>
        </div>
      </div>

      <div className="categories-grid">
        {categories.map((categorie) => (
          <Link
            to={`/medicaments?categorie=${encodeURIComponent(categorie.filtre)}`}
            className="categorie-card"
            key={categorie.id}
          >
            <h3>{categorie.nom}</h3>
            <p>{categorie.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default CategoriesMedicaments;
