import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import pharmacieApropos from "../../assets/histoire.png";
import missionAizon from "../../assets/missions.png";
import vision from "../../assets/vision.png";

import "../../styles/APropos.css";

function APropos() {
  return (
    <>
      <Navbar />

      <main className="apropos-page">
        <section className="apropos-hero">
          <div className="apropos-hero-content">
            <span>À PROPOS D'AIZON</span>

            <h1>
              La santé de proximité,
              <br />
              plus accessible au Bénin.
            </h1>

            <p>
              AIZON facilite la recherche de pharmacies et l'accès aux
              informations sur les médicaments partout au Bénin.
            </p>
          </div>
        </section>
        <section className="apropos-histoire">
          <div className="histoire-content">
            <div className="histoire-text">
              <span className="apropos-label">QUI SOMMES-NOUS ?</span>

              <h2>
                Une solution pensée pour faciliter la recherche de pharmacies.
              </h2>

              <p>
                Trouver une pharmacie ou obtenir des informations sur un
                médicament peut parfois demander du temps et des déplacements.
                AIZON est une plateforme conçue pour simplifier cette recherche
                au Bénin.
              </p>

              <p>
                Notre objectif est de rapprocher les utilisateurs des pharmacies
                en leur permettant de consulter plus facilement les informations
                utiles : localisation, coordonnées et renseignements sur les
                médicaments proposés dans notre catalogue.
              </p>
            </div>

            <div className="histoire-image">
              <img src={pharmacieApropos} alt="Intérieur d'une pharmacie" />
            </div>
          </div>
        </section>
        <section className="apropos-mission">
          <div className="mission-content">
            <div className="mission-image">
              <img
                src={missionAizon}
                alt="Pharmacien accompagnant un client dans une pharmacie"
              />
            </div>

            <div className="mission-text">
              <span className="apropos-label">NOTRE MISSION</span>

              <h2>
                Simplifier l'accès aux pharmacies et aux informations de santé.
              </h2>

              <p>
                AIZON a pour mission de faciliter le quotidien des populations
                au Bénin en rendant la recherche de pharmacies plus simple et
                plus rapide.
              </p>

              <p>
                Nous souhaitons permettre à chacun de localiser les pharmacies,
                consulter leurs coordonnées et découvrir des informations utiles
                sur les médicaments disponibles dans notre catalogue.
              </p>
            </div>
          </div>
        </section>
        <section className="apropos-vision">
          <div className="vision-content">
            <div className="vision-text">
              <span className="apropos-label">NOTRE VISION</span>

              <h2>
                Un accès aux services pharmaceutiques plus simple pour tous.
              </h2>

              <p>
                Nous imaginons un Bénin où chacun peut trouver plus facilement
                une pharmacie, connaître sa localisation et accéder aux
                informations utiles avant de se déplacer.
              </p>

              <p>
                À travers AIZON, nous souhaitons contribuer à un environnement
                où le numérique rapproche les populations des services
                pharmaceutiques et facilite leur quotidien.
              </p>
            </div>

            <div className="vision-image">
              <img
                src={vision}
                alt="Pharmacie moderne et bien organisée"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default APropos;
