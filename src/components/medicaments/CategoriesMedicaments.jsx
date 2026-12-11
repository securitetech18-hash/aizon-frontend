import { Link } from "react-router-dom";
import "../../styles/CategoriesMedicaments.css";

const categories = [
  {
    id: 1,
    nom: "Antalgiques",
    description: "Médicaments contre la douleur.",
    filtre: "Antalgique",
  },
  {
    id: 2,
    nom: "Antibiotiques",
    description: "Médicaments contre certaines infections bactériennes.",
    filtre: "Antibiotique",
  },
  {
    id: 3,
    nom: "Vitamines",
    description: "Vitamines et compléments alimentaires.",
    filtre: "Vitamine",
  },
  {
    id: 4,
    nom: "Antipaludiques",
    description: "Médicaments utilisés contre le paludisme.",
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
    description: "Médicaments contre la toux.",
    filtre: "Antitussique",
  },
];

function CategoriesMedicaments() {
  return (
    <section className="categories-medicaments">
      <div className="categories-header">
        <div>
          <span className="categories-label">EXPLORER</span>
          <h2>Parcourir par catégorie</h2>
          <p>
            Retrouvez plus facilement les médicaments selon leur catégorie.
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