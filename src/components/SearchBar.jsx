import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import "../Styles/SearchBar.css";

function SearchBar() {
  const [recherche, setRecherche] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (!recherche.trim()) {
      return;
    }

    navigate(`/recherche?medicament=${encodeURIComponent(recherche.trim())}`);
  };

  return (
    <section className="search-section">
      <form className="search-bar" onSubmit={handleSearch}>
        <Search size={22} className="search-icon" />

        <input
          type="text"
          placeholder="Quel mÃ©dicament recherchez-vous ?"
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

export default SearchBar;
