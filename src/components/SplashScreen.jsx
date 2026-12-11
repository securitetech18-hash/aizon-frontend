import { Plus } from "lucide-react";
import "../Styles/SplashScreen.css";

function SplashScreen() {
  return (
    <div className="splash-screen">
      <div className="splash-content">

        <div className="splash-logo">
          <Plus size={42} strokeWidth={3} />
        </div>

        <h1>AIZON</h1>

        <p>Votre santÃ©, Ã  proximitÃ©.</p>

        <div className="splash-loader"></div>

      </div>
    </div>
  );
}

export default SplashScreen;
