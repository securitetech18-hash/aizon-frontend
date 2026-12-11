import { useParams, Link } from "react-router-dom";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import "../../Styles/DetailsMedicament.css";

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

    dci: "ParacÃ©tamol",
    composition: "Ã€ vÃ©rifier selon la notice du produit.",
    forme: "Ã€ vÃ©rifier",
    dosage: "500 mg",
    laboratoire: "Ã€ renseigner",
    indications: "Ã€ vÃ©rifier selon une source mÃ©dicale fiable.",
    precautions: "Ã€ vÃ©rifier selon la notice officielle.",
  },
  {
    id: 2,
    nom: "Amoxicilline 500 mg",
    categorie: "Antibiotique",
    description: "Antibiotique indiquÃ© dans certaines infections bactÃ©riennes.",
    image: amoxicilline,
    dci: "Amoxicilline",
    composition: "Ã€ vÃ©rifier selon la notice du produit.",
    forme: "Ã€ vÃ©rifier",
    dosage: "500 mg",
    laboratoire: "Ã€ renseigner",
    indications: "Ã€ vÃ©rifier selon une source mÃ©dicale fiable.",
    precautions: "Ã€ vÃ©rifier selon la notice officielle.",
  },
  {
    id: 3,
    nom: "Vitamine C 1000 mg",
    categorie: "Vitamine",
    description: "ComplÃ©ment alimentaire Ã  base de vitamine C.",
    image: vitamineC,
    dci: "Acide ascorbique",
    composition: "Ã€ vÃ©rifier selon la notice du produit.",
    forme: "Ã€ vÃ©rifier",
    dosage: "1000 mg",
    laboratoire: "Ã€ renseigner",
    indications: "Ã€ vÃ©rifier selon une source fiable.",
    precautions: "Ã€ vÃ©rifier selon la notice du produit.",
  },
  {
    id: 4,
    nom: "ArtÃ©mÃ©ther-LumÃ©fantrine",
    categorie: "Antipaludique",
    description:
      "Association mÃ©dicamenteuse utilisÃ©e dans le traitement du paludisme.",
    image: antipaludique,
    dci: "ArtÃ©mÃ©ther + LumÃ©fantrine",
    composition: "Ã€ vÃ©rifier selon la notice du produit.",
    forme: "Ã€ vÃ©rifier",
    dosage: "Ã€ vÃ©rifier",
    laboratoire: "Ã€ renseigner",
    indications: "Ã€ vÃ©rifier selon une source mÃ©dicale fiable.",
    precautions: "Ã€ vÃ©rifier selon la notice officielle.",
  },
  {
    id: 5,
    nom: "CrÃ¨me hydratante",
    categorie: "Dermatologie",
    description: "Produit destinÃ© Ã  l'hydratation de la peau.",
    image: creme,
    dci: "Non applicable",
    composition: "Ã€ renseigner selon le produit.",
    forme: "CrÃ¨me",
    dosage: "Non applicable",
    laboratoire: "Ã€ renseigner",
    indications: "Ã€ renseigner selon le fabricant.",
    precautions: "Ã€ vÃ©rifier selon l'Ã©tiquetage du produit.",
  },
  {
    id: 6,
    nom: "Sirop contre la toux",
    categorie: "Antitussique",
    description: "Produit destinÃ© Ã  soulager certains symptÃ´mes de la toux.",
    image: sirop,
    dci: "Ã€ renseigner",
    composition: "Ã€ vÃ©rifier selon la notice du produit.",
    forme: "Sirop",
    dosage: "Ã€ vÃ©rifier",
    laboratoire: "Ã€ renseigner",
    indications: "Ã€ vÃ©rifier selon une source mÃ©dicale fiable.",
    precautions: "Ã€ vÃ©rifier selon la notice officielle.",
  },
];
const pharmaciesDisponibles = [
  {
    id: 1,
    nom: "Pharmacie Cristal",
    quartier: "Agla, Cotonou",
    adresse: "Agla, Cotonou",
    telephone: "Ã€ renseigner",
    disponibilite: "Ã€ confirmer",
  },
  {
    id: 2,
    nom: "Pharmacie Menontin",
    quartier: "MÃ¨nontin, Cotonou",
    adresse: "MÃ¨nontin, Cotonou",
    telephone: "Ã€ renseigner",
    disponibilite: "Ã€ confirmer",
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
            â† Retour au catalogue
          </Link>

          {medicament ? (
            <>
              {/* PrÃ©sentation du mÃ©dicament */}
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

              {/* Informations gÃ©nÃ©rales */}
              <section className="informations-generales">
                <h2>Informations gÃ©nÃ©rales</h2>

                <div className="informations-generales-grid">
                  <div className="information-item">
                    <span>Composition</span>
                    <p>{medicament.composition || "Ã€ renseigner"}</p>
                  </div>

                  <div className="information-item">
                    <span>Forme pharmaceutique</span>
                    <p>{medicament.forme || "Ã€ renseigner"}</p>
                  </div>

                  <div className="information-item">
                    <span>Dosage</span>
                    <p>{medicament.dosage || "Ã€ renseigner"}</p>
                  </div>

                  <div className="information-item">
                    <span>Laboratoire</span>
                    <p>{medicament.laboratoire || "Ã€ renseigner"}</p>
                  </div>
                </div>
              </section>
              <section className="medicament-precautions">
                <h2>Indications</h2>
                <p>{medicament.indications}</p>

                <h2>PrÃ©cautions d'utilisation</h2>
                <p>{medicament.precautions}</p>
              </section>

              {/* Pharmacies disponibles */}
              <section className="pharmacies-medicament">
                <h2>Pharmacies disponibles</h2>

                <p className="pharmacies-intro">
                  Retrouvez les pharmacies associÃ©es Ã  ce mÃ©dicament.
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
                      <p>TÃ©lÃ©phone : {pharmacie.telephone}</p>
                      <span>{pharmacie.disponibilite}</span>
                    </article>
                  ))}
                </div>
              </section>
            </>
          ) : (
            <p className="medicament-introuvable">MÃ©dicament introuvable.</p>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default DetailsMedicament;

