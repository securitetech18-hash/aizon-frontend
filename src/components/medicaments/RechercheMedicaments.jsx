import { Search } from "lucide-react";
import "../../Styles/RechercheMedicaments.css";

function RechercheMedicaments({ recherche, setRecherche }) {
  return (
    <section className="recherche-medicaments">
      <form
        className="recherche-medicaments-bar"
        onSubmit={(e) => e.preventDefault()}
      >
        <Search size={21} className="recherche-icon" />

        <input
          type="text"
          placeholder="Rechercher un mÃ©dicament..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <button type="submit">
          Rechercher
        </button>
      </form>
    </section>
  );
}

export default RechercheMedicaments;
