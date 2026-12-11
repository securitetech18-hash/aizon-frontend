import { useParams, Link } from "react-router-dom";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import "../../styles/DetailsMedicament.css";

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

    dci: "Paracétamol",
    composition: "À vérifier selon la notice du produit.",
    forme: "À vérifier",
    dosage: "500 mg",
    laboratoire: "À renseigner",
    indications: "À vérifier selon une source médicale fiable.",
    precautions: "À vérifier selon la notice officielle.",
  },
  {
    id: 2,
    nom: "Amoxicilline 500 mg",
    categorie: "Antibiotique",
    description: "Antibiotique indiqué dans certaines infections bactériennes.",
    image: amoxicilline,
    dci: "Amoxicilline",
    composition: "À vérifier selon la notice du produit.",
    forme: "À vérifier",
    dosage: "500 mg",
    laboratoire: "À renseigner",
    indications: "À vérifier selon une source médicale fiable.",
    precautions: "À vérifier selon la notice officielle.",
  },
  {
    id: 3,
    nom: "Vitamine C 1000 mg",
    categorie: "Vitamine",
    description: "Complément alimentaire à base de vitamine C.",
    image: vitamineC,
    dci: "Acide ascorbique",
    composition: "À vérifier selon la notice du produit.",
    forme: "À vérifier",
    dosage: "1000 mg",
    laboratoire: "À renseigner",
    indications: "À vérifier selon une source fiable.",
    precautions: "À vérifier selon la notice du produit.",
  },
  {
    id: 4,
    nom: "Artéméther-Luméfantrine",
    categorie: "Antipaludique",
    description:
      "Association médicamenteuse utilisée dans le traitement du paludisme.",
    image: antipaludique,
    dci: "Artéméther + Luméfantrine",
    composition: "À vérifier selon la notice du produit.",
    forme: "À vérifier",
    dosage: "À vérifier",
    laboratoire: "À renseigner",
    indications: "À vérifier selon une source médicale fiable.",
    precautions: "À vérifier selon la notice officielle.",
  },
  {
    id: 5,
    nom: "Crème hydratante",
    categorie: "Dermatologie",
    description: "Produit destiné à l'hydratation de la peau.",
    image: creme,
    dci: "Non applicable",
    composition: "À renseigner selon le produit.",
    forme: "Crème",
    dosage: "Non applicable",
    laboratoire: "À renseigner",
    indications: "À renseigner selon le fabricant.",
    precautions: "À vérifier selon l'étiquetage du produit.",
  },
  {
    id: 6,
    nom: "Sirop contre la toux",
    categorie: "Antitussique",
    description: "Produit destiné à soulager certains symptômes de la toux.",
    image: sirop,
    dci: "À renseigner",
    composition: "À vérifier selon la notice du produit.",
    forme: "Sirop",
    dosage: "À vérifier",
    laboratoire: "À renseigner",
    indications: "À vérifier selon une source médicale fiable.",
    precautions: "À vérifier selon la notice officielle.",
  },
];
const pharmaciesDisponibles = [
  {
    id: 1,
    nom: "Pharmacie Cristal",
    quartier: "Agla, Cotonou",
    adresse: "Agla, Cotonou",
    telephone: "À renseigner",
    disponibilite: "À confirmer",
  },
  {
    id: 2,
    nom: "Pharmacie Menontin",
    quartier: "Mènontin, Cotonou",
    adresse: "Mènontin, Cotonou",
    telephone: "À renseigner",
    disponibilite: "À confirmer",
  },
];

function DetailsMedicament() {
  const { id } = useParams();

  const medicament = medicaments.find((item) => item.id === Number(id));

  return (
    <>
      <Navbar />

      <main className="details-medicament-page">
        <div className="details-medicament-container">
          <Link to="/medicaments" className="retour-medicaments">
            ← Retour au catalogue
          </Link>

          {medicament ? (
            <>
              {/* Présentation du médicament */}
              <section className="details-medicament-card">
                <div className="details-medicament-image">
                  <img src={medicament.image} alt={medicament.nom} />
                </div>

                <div className="details-medicament-infos">
                  <span className="details-medicament-categorie">
                    {medicament.categorie}
                  </span>

                  <h1>{medicament.nom}</h1>
                  <p>{medicament.description}</p>
                </div>
              </section>

              {/* Informations générales */}
              <section className="informations-generales">
                <h2>Informations générales</h2>

                <div className="informations-generales-grid">
                  <div className="information-item">
                    <span>Composition</span>
                    <p>{medicament.composition || "À renseigner"}</p>
                  </div>

                  <div className="information-item">
                    <span>Forme pharmaceutique</span>
                    <p>{medicament.forme || "À renseigner"}</p>
                  </div>

                  <div className="information-item">
                    <span>Dosage</span>
                    <p>{medicament.dosage || "À renseigner"}</p>
                  </div>

                  <div className="information-item">
                    <span>Laboratoire</span>
                    <p>{medicament.laboratoire || "À renseigner"}</p>
                  </div>
                </div>
              </section>
              <section className="medicament-precautions">
                <h2>Indications</h2>
                <p>{medicament.indications}</p>

                <h2>Précautions d'utilisation</h2>
                <p>{medicament.precautions}</p>
              </section>

              {/* Pharmacies disponibles */}
              <section className="pharmacies-medicament">
                <h2>Pharmacies disponibles</h2>

                <p className="pharmacies-intro">
                  Retrouvez les pharmacies associées à ce médicament.
                </p>

                <div className="pharmacies-medicament-grid">
                  {pharmaciesDisponibles.map((pharmacie) => (
                    <article
                      className="pharmacie-medicament-card"
                      key={pharmacie.id}
                    >
                      <h3>{pharmacie.nom}</h3>
                      <p>{pharmacie.quartier}</p>
                      <p>Adresse : {pharmacie.adresse}</p>
                      <p>Téléphone : {pharmacie.telephone}</p>
                      <span>{pharmacie.disponibilite}</span>
                    </article>
                  ))}
                </div>
              </section>
            </>
          ) : (
            <p className="medicament-introuvable">Médicament introuvable.</p>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default DetailsMedicament;
