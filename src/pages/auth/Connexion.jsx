import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";

import "../../Styles/Connexion.css";

function Connexion() {
  const [afficherMotDePasse, setAfficherMotDePasse] = useState(false);

  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");

  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);

  const navigate = useNavigate();

  // Fonction de connexion
  async function gererConnexion(e) {
    e.preventDefault();

    setErreur("");

    try {
      setChargement(true);

      const reponse = await fetch("https://aizon-backend.vercel.app/api/auth/connexion", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          motDePasse,
        }),
      });

      const donnees = await reponse.json();

      if (!reponse.ok) {
        setErreur(donnees.message || "Identifiants incorrects.");
        return;
      }

      // Enregistrer le token et les informations utilisateur
      localStorage.setItem("token", donnees.token);
      localStorage.setItem("utilisateur", JSON.stringify(donnees.utilisateur));

      // Rediriger selon le rÃ´le de l'utilisateur
      const role = donnees.utilisateur.role;

      if (role === "patient") {
        navigate("/espace-patient");
      } else if (role === "pharmacien") {
        navigate("/espace-pharmacien");
      } else if (role === "admin") {
        navigate("/admin");
      } else {
        setErreur("RÃ´le utilisateur non reconnu.");
      }
    } catch (error) {
      console.error("Erreur connexion :", error);
      setErreur("Impossible de contacter le serveur.");
    } finally {
      setChargement(false);
    }
  }

  return (
    <main className="connexion-page">
      <section className="connexion-form-section">
        <div className="connexion-card">
          <Link to="/" className="connexion-logo">
            <span className="logo-icon">+</span>
            AIZON
          </Link>

          <h1>Bienvenue sur AIZON</h1>

          <p className="connexion-description">Connectez-vous Ã  votre compte</p>

          <form className="connexion-form" onSubmit={gererConnexion}>
            <label htmlFor="email">Adresse e-mail</label>

            <div className="connexion-input">
              <Mail size={19} />

              <input
                type="email"
                id="email"
                placeholder="Votre adresse e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label htmlFor="password">Mot de passe</label>

            <div className="connexion-input">
              <Lock size={19} />

              <input
                type={afficherMotDePasse ? "text" : "password"}
                id="password"
                placeholder="Votre mot de passe"
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setAfficherMotDePasse(!afficherMotDePasse)}
                className="password-toggle"
              >
                {afficherMotDePasse ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            {erreur && <p>{erreur}</p>}

            <button
              type="submit"
              className="connexion-button"
              disabled={chargement}
            >
              {chargement ? "Connexion en cours..." : "Se connecter"}
              {!chargement && <ArrowRight size={19} />}
            </button>
          </form>

          <div className="connexion-separator">
            <span></span>
            ou
            <span></span>
          </div>

          <p className="inscription-link">
            Pas encore de compte ?<Link to="/inscription"> S'inscrire</Link>
          </p>

          <Link to="/" className="retour-accueil">
            â† Retour Ã  l'accueil
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Connexion;

