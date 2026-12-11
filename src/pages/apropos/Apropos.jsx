import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import pharmacieApropos from "../../assets/histoire.png";
import missionAizon from "../../assets/missions.png";
import vision from "../../assets/vision.png";

import "../../Styles/APropos.css";

function APropos() {
  return (
    <>
      <Navbar />

      <main className="apropos-page">
        <section className="apropos-hero">
          <div className="apropos-hero-content">
            <span>Ã€ PROPOS D'AIZON</span>

            <h1>
              La santÃ© de proximitÃ©,
              <br />
              plus accessible au BÃ©nin.
            </h1>

            <p>
              AIZON facilite la recherche de pharmacies et l'accÃ¨s aux
              informations sur les mÃ©dicaments partout au BÃ©nin.
            </p>
          </div>
        </section>
        <section className="apropos-histoire">
          <div className="histoire-content">
            <div className="histoire-text">
              <span className="apropos-label">QUI SOMMES-NOUS ?</span>

              <h2>
                Une solution pensÃ©e pour faciliter la recherche de pharmacies.
              </h2>

              <p>
                Trouver une pharmacie ou obtenir des informations sur un
                mÃ©dicament peut parfois demander du temps et des dÃ©placements.
                AIZON est une plateforme conÃ§ue pour simplifier cette recherche
                au BÃ©nin.
              </p>

              <p>
                Notre objectif est de rapprocher les utilisateurs des pharmacies
                en leur permettant de consulter plus facilement les informations
                utiles : localisation, coordonnÃ©es et renseignements sur les
                mÃ©dicaments proposÃ©s dans notre catalogue.
              </p>
            </div>

            <div className="histoire-image">
              <img src={pharmacieApropos} alt="IntÃ©rieur d'une pharmacie" />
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
                Simplifier l'accÃ¨s aux pharmacies et aux informations de santÃ©.
              </h2>

              <p>
                AIZON a pour mission de faciliter le quotidien des populations
                au BÃ©nin en rendant la recherche de pharmacies plus simple et
                plus rapide.
              </p>

              <p>
                Nous souhaitons permettre Ã  chacun de localiser les pharmacies,
                consulter leurs coordonnÃ©es et dÃ©couvrir des informations utiles
                sur les mÃ©dicaments disponibles dans notre catalogue.
              </p>
            </div>
          </div>
        </section>
        <section className="apropos-vision">
          <div className="vision-content">
            <div className="vision-text">
              <span className="apropos-label">NOTRE VISION</span>

              <h2>
                Un accÃ¨s aux services pharmaceutiques plus simple pour tous.
              </h2>

              <p>
                Nous imaginons un BÃ©nin oÃ¹ chacun peut trouver plus facilement
                une pharmacie, connaÃ®tre sa localisation et accÃ©der aux
                informations utiles avant de se dÃ©placer.
              </p>

              <p>
                Ã€ travers AIZON, nous souhaitons contribuer Ã  un environnement
                oÃ¹ le numÃ©rique rapproche les populations des services
                pharmaceutiques et facilite leur quotidien.
              </p>
            </div>

            <div className="vision-image">
              <img
                src={vision}
                alt="Pharmacie moderne et bien organisÃ©e"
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

