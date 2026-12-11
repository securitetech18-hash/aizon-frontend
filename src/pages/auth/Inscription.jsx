import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight
} from "lucide-react";

import "../../Styles/Inscription.css";

function Inscription() {
  const [afficherMotDePasse, setAfficherMotDePasse] = useState(false);
  const [afficherConfirmation, setAfficherConfirmation] = useState(false);

  // RÃ©cupÃ©ration des valeurs du formulaire
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");

  // Messages de retour
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);

  // Navigation
  const navigate = useNavigate();

  // Fonction d'inscription
  async function gererInscription(e) {
    e.preventDefault();

    setMessage("");
    setErreur("");

    // VÃ©rifier les mots de passe
    if (password !== confirmation) {
      setErreur("Les mots de passe ne correspondent pas.");
      return;
    }

    try {
      setChargement(true);

      const reponse = await fetch(
        "https://aizon-backend.vercel.app/api/auth/inscription",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            nom,
            email,
            telephone,
            motDePasse: password
          })
        }
      );

      const donnees = await reponse.json();

      if (!reponse.ok) {
        setErreur(donnees.message || "Erreur lors de l'inscription.");
        return;
      }

      setMessage("Compte crÃ©Ã© avec succÃ¨s !");

      // Vider le formulaire
      setNom("");
      setEmail("");
      setTelephone("");
      setPassword("");
      setConfirmation("");

      // Rediriger vers la connexion aprÃ¨s 1,5 seconde
      setTimeout(() => {
        navigate("/connexion");
      }, 1500);

    } catch (error) {
      console.error("Erreur inscription :", error);
      setErreur("Impossible de contacter le serveur.");
    } finally {
      setChargement(false);
    }
  }

  return (
    <main className="inscription-page">
      <section className="inscription-form-section">
        <div className="inscription-card">

          <Link to="/" className="inscription-logo">
            <span className="logo-icon">+</span>
            AIZON
          </Link>

          <h1>CrÃ©er un compte</h1>

          <p className="inscription-description">
            Rejoignez AIZON et simplifiez votre recherche de pharmacies.
          </p>

          <form
            className="inscription-form"
            onSubmit={gererInscription}
          >
            <label htmlFor="nom">Nom complet</label>

            <div className="inscription-input">
              <User size={19} />
              <input
                type="text"
                id="nom"
                placeholder="Votre nom complet"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                required
              />
            </div>

            <label htmlFor="email">Adresse e-mail</label>

            <div className="inscription-input">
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

            <label htmlFor="telephone">NumÃ©ro de tÃ©lÃ©phone</label>

            <div className="inscription-input">
              <Phone size={19} />
              <input
                type="tel"
                id="telephone"
                placeholder="Ex : 01 XX XX XX XX"
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
                required
              />
            </div>

            <label htmlFor="password">Mot de passe</label>

            <div className="inscription-input">
              <Lock size={19} />
              <input
                type={afficherMotDePasse ? "text" : "password"}
                id="password"
                placeholder="CrÃ©er un mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setAfficherMotDePasse(!afficherMotDePasse)
                }
              >
                {afficherMotDePasse ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            <label htmlFor="confirmation">
              Confirmer le mot de passe
            </label>

            <div className="inscription-input">
              <Lock size={19} />
              <input
                type={afficherConfirmation ? "text" : "password"}
                id="confirmation"
                placeholder="Confirmer votre mot de passe"
                value={confirmation}
                onChange={(e) => setConfirmation(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setAfficherConfirmation(!afficherConfirmation)
                }
              >
                {afficherConfirmation ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            {message && <p>{message}</p>}
            {erreur && <p>{erreur}</p>}

            <button
              type="submit"
              className="inscription-button"
              disabled={chargement}
            >
              {chargement ? "Inscription en cours..." : "CrÃ©er mon compte"}
              {!chargement && <ArrowRight size={19} />}
            </button>
          </form>

          <div className="inscription-separator">
            <span></span>
            ou
            <span></span>
          </div>

          <p className="connexion-link">
            Vous avez dÃ©jÃ  un compte ?
            <Link to="/connexion"> Se connecter</Link>
          </p>

          <Link to="/" className="inscription-retour">
            â† Retour Ã  l'accueil
          </Link>

        </div>
      </section>
    </main>
  );
}

export default Inscription;
