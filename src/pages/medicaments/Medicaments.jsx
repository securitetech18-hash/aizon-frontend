import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import RechercheMedicaments from "../../components/medicaments/RechercheMedicaments";
import CatalogueMedicaments from "../../components/medicaments/CatalogueMedicaments";

import "../../Styles/Medicaments.css";

function Medicaments() {
  const [recherche, setRecherche] = useState("");
  const [searchParams] = useSearchParams();

  const categorie = searchParams.get("categorie") || "";

  return (
    <>
      <Navbar />

      <main>
        <section className="medicaments-hero">
          <div className="medicaments-hero-content">
            <span>CATALOGUE</span>

            <h1>DÃ©couvrez nos mÃ©dicaments</h1>

            <p>
              Retrouvez les informations sur les mÃ©dicaments
              et recherchez facilement celui dont vous avez besoin.
            </p>
          </div>
        </section>

        <RechercheMedicaments
          recherche={recherche}
          setRecherche={setRecherche}
        />

        <CatalogueMedicaments
          recherche={recherche}
          categorie={categorie}
        />
      </main>

      <Footer />
    </>
  );
}

export default Medicaments;
