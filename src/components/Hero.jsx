import { MapPin } from "lucide-react";
import heroImage from "../assets/femme-verte.png";
import "../Styles/Hero.css";

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-overlay">
        <div className="hero-content">

          

          <p className="hero-slogan">
            Votre santé, à proximité.
          </p>

          <h1>
            Trouvez vos médicaments
            <br />
            <span>simplement.</span>
          </h1>

          <div className="hero-location">
            <MapPin size={18} />
            <span>Cotonou, Bénin</span>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;