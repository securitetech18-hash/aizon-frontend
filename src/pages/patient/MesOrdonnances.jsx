import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import imageCompression from "browser-image-compression";

import {
  ArrowLeft,
  FileText,
  Plus,
  Clock,
  ClipboardList,
  X,
  Upload,
  Trash2,
  CheckCircle,
  LoaderCircle,
} from "lucide-react";

import "../../Styles/MesOrdonnances.css";

const API_URL = "https://aizon-backend.vercel.app/api";

function MesOrdonnances() {
  const navigate = useNavigate();

  // Ã‰tats du formulaire
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);
  const [photos, setPhotos] = useState([]);
  const [pharmacies, setPharmacies] = useState([]);
  const [pharmaciesSelectionnees, setPharmaciesSelectionnees] = useState([]);
  const [consentement, setConsentement] = useState(false);

  // Ã‰tats de chargement et messages
  const [chargement, setChargement] = useState(false);
  const [chargementPhotos, setChargementPhotos] = useState(false);
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");

  // Ã‰tats de l'historique
  const [ordonnances, setOrdonnances] = useState([]);
  const [chargementHistorique, setChargementHistorique] = useState(true);

  // Lire la rÃ©ponse JSON du serveur
  async function lireReponse(reponse) {
    try {
      return await reponse.json();
    } catch {
      throw new Error("Le serveur a renvoyÃ© une rÃ©ponse invalide.");
    }
  }

  // Charger l'historique des ordonnances
  const chargerHistorique = useCallback(async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error(
        "Tu dois Ãªtre connectÃ©e pour consulter tes ordonnances."
      );
    }

    const reponse = await fetch(
      `${API_URL}/ordonnances/mes-ordonnances`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const donnees = await lireReponse(reponse);

    if (!reponse.ok) {
      throw new Error(
        donnees.message || "Impossible de rÃ©cupÃ©rer ton historique."
      );
    }

    setOrdonnances(donnees.ordonnances || []);
  }, []);

  // Charger les pharmacies et l'historique au dÃ©marrage
  useEffect(() => {
    let actif = true;

    async function chargerDonnees() {
      try {
        const reponse = await fetch(`${API_URL}/pharmacies`);
        const donnees = await lireReponse(reponse);

        if (!reponse.ok) {
          throw new Error("Impossible de rÃ©cupÃ©rer les pharmacies.");
        }

        if (actif) {
          setPharmacies(donnees.pharmacies || []);
        }
      } catch (erreur) {
        if (actif) {
          setErreur(erreur.message);
        }
      }

      try {
        await chargerHistorique();
      } catch (erreur) {
        if (actif) {
          setErreur(erreur.message);
        }
      } finally {
        if (actif) {
          setChargementHistorique(false);
        }
      }
    }

    chargerDonnees();

    return () => {
      actif = false;
    };
  }, [chargerHistorique]);

  // Compresser et ajouter plusieurs photos
  async function gererSelectionPhotos(e) {
    const fichiers = Array.from(e.target.files || []);

    if (fichiers.length === 0) return;

    setErreur("");
    setMessage("");

    if (photos.length + fichiers.length > 10) {
      setErreur("Tu peux envoyer au maximum 10 photos par ordonnance.");
      e.target.value = "";
      return;
    }

    setChargementPhotos(true);

    const nouvellesPhotos = [];

    try {
      for (const fichier of fichiers) {
        if (!fichier.type.startsWith("image/")) {
          throw new Error("SÃ©lectionne uniquement des images.");
        }

        const options = {
          maxSizeMB: 1,
          maxWidthOrHeight: 1920,
          useWebWorker: true,
        };

        const photoCompressee = await imageCompression(
          fichier,
          options
        );

        nouvellesPhotos.push({
          id: `${Date.now()}-${Math.random()}`,
          fichier: photoCompressee,
          apercu: URL.createObjectURL(photoCompressee),
        });
      }

      setPhotos((anciennesPhotos) => [
        ...anciennesPhotos,
        ...nouvellesPhotos,
      ]);
    } catch (erreur) {
      // LibÃ©rer les aperÃ§us crÃ©Ã©s si une compression Ã©choue
      nouvellesPhotos.forEach((photo) => {
        URL.revokeObjectURL(photo.apercu);
      });

      setErreur(
        erreur.message || "Erreur pendant la compression des photos."
      );
    } finally {
      setChargementPhotos(false);
      e.target.value = "";
    }
  }

  // Supprimer une photo
  function supprimerPhoto(id) {
    const photo = photos.find((element) => element.id === id);

    if (photo) {
      URL.revokeObjectURL(photo.apercu);
    }

    setPhotos((anciennesPhotos) =>
      anciennesPhotos.filter((element) => element.id !== id)
    );
  }

  // SÃ©lectionner ou dÃ©sÃ©lectionner une pharmacie
  function gererPharmacie(id) {
    setPharmaciesSelectionnees((anciennes) =>
      anciennes.includes(id)
        ? anciennes.filter((element) => element !== id)
        : [...anciennes, id]
    );
  }

  // Ouvrir ou fermer le formulaire
  function ouvrirFormulaire() {
    setFormulaireOuvert((ouvert) => !ouvert);
    setErreur("");
    setMessage("");
  }

  // Envoyer rÃ©ellement l'ordonnance au backend
  async function gererEnvoi(e) {
    e.preventDefault();

    setErreur("");
    setMessage("");

    if (photos.length === 0) {
      setErreur("Ajoute au moins une photo de ton ordonnance.");
      return;
    }

    if (chargementPhotos) {
      setErreur("Attends la fin de la compression des photos.");
      return;
    }

    if (pharmaciesSelectionnees.length === 0) {
      setErreur("Choisis au moins une pharmacie destinataire.");
      return;
    }

    if (!consentement) {
      setErreur(
        "Tu dois accepter le traitement de tes donnÃ©es de santÃ©."
      );
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setErreur("Tu dois Ãªtre connectÃ©e pour envoyer une ordonnance.");
      return;
    }

    try {
      setChargement(true);

      const formulaire = new FormData();

      // Ajouter toutes les photos
      photos.forEach((photo) => {
        formulaire.append("photos", photo.fichier);
      });

      // Ajouter les pharmacies sÃ©lectionnÃ©es
      formulaire.append(
        "pharmaciesIds",
        JSON.stringify(pharmaciesSelectionnees)
      );

      // Ajouter le consentement
      formulaire.append("consentement", "true");

      // Envoyer au backend
      const reponse = await fetch(`${API_URL}/ordonnances`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formulaire,
      });

      const donnees = await lireReponse(reponse);

      if (!reponse.ok) {
        throw new Error(
          donnees.message || "Une erreur est survenue pendant l'envoi."
        );
      }

      setMessage(
        donnees.message || "Ton ordonnance a Ã©tÃ© envoyÃ©e avec succÃ¨s."
      );

      // LibÃ©rer les aperÃ§us avant de vider les photos
      photos.forEach((photo) => {
        URL.revokeObjectURL(photo.apercu);
      });

      // RÃ©initialiser le formulaire
      setPhotos([]);
      setPharmaciesSelectionnees([]);
      setConsentement(false);

      // Actualiser l'historique
      try {
        await chargerHistorique();
      } catch {
        setErreur(
          "Ordonnance envoyÃ©e, mais impossible d'actualiser l'historique."
        );
      }
    } catch (erreur) {
      setErreur(erreur.message);
    } finally {
      setChargement(false);
    }
  }

  // Retrouver le nom des pharmacies destinataires
  function obtenirNomsPharmacies(ids) {
    if (!ids || ids.length === 0) {
      return "Aucune pharmacie";
    }

    return ids
      .map((id) => {
        const pharmacie = pharmacies.find(
          (element) => element._id === id
        );

        return pharmacie ? pharmacie.nom : "Pharmacie";
      })
      .join(", ");
  }

  // Formater la date
  function formaterDate(date) {
    if (!date) return "Date indisponible";

    return new Date(date).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  return (
    <div className="ordonnances-page">

      {/* EN-TÃŠTE */}
      <header className="ordonnances-header">
        <button
          type="button"
          className="ordonnances-back"
          onClick={() => navigate("/espace-patient")}
        >
          <ArrowLeft size={18} />
          Retour au tableau de bord
        </button>

        <h1>Mes ordonnances</h1>

        <p>
          Envoyez vos ordonnances aux pharmacies et suivez
          leurs rÃ©ponses depuis votre espace patient.
        </p>
      </header>

      {/* BLOC D'ENVOI */}
      <section className="ordonnances-action">
        <div className="ordonnances-action-icon">
          <FileText size={30} />
        </div>

        <div className="ordonnances-action-content">
          <h2>Vous avez une nouvelle ordonnance ?</h2>

          <p>
            Envoyez une ou plusieurs photos de votre ordonnance
            aux pharmacies de votre choix.
          </p>
        </div>

        <button
          type="button"
          className="ordonnances-add-button"
          onClick={ouvrirFormulaire}
        >
          {formulaireOuvert ? <X size={18} /> : <Plus size={18} />}
          {formulaireOuvert ? "Fermer" : "Envoyer une ordonnance"}
        </button>
      </section>

      {/* FORMULAIRE */}
      {formulaireOuvert && (
        <section className="ordonnance-form-section">

          <div className="ordonnance-form-heading">
            <h2>Nouvelle ordonnance</h2>

            <p>
              ComplÃ¨te les informations ci-dessous pour transmettre
              ton ordonnance aux pharmacies.
            </p>
          </div>

          <form onSubmit={gererEnvoi}>

            {/* PHOTOS */}
            <div className="ordonnance-form-group">
              <label className="ordonnance-label">
                Photos de l'ordonnance
              </label>

              <p className="ordonnance-help">
                Tu peux ajouter plusieurs photos. Elles seront
                automatiquement compressÃ©es avant leur envoi.
              </p>

              <label
                htmlFor="photos-ordonnance"
                className="ordonnance-upload-zone"
              >
                <Upload size={28} />
                <strong>Ajouter des photos</strong>
                <span>JPG, PNG ou autres formats image</span>
              </label>

              <input
                id="photos-ordonnance"
                type="file"
                accept="image/*"
                multiple
                onChange={gererSelectionPhotos}
                disabled={chargement || chargementPhotos}
                hidden
              />

              {chargementPhotos && (
                <p className="ordonnance-loading">
                  <LoaderCircle size={17} />
                  Compression des photos en cours...
                </p>
              )}

              {photos.length > 0 && (
                <div className="ordonnance-photos-grid">
                  {photos.map((photo) => (
                    <div
                      className="ordonnance-photo"
                      key={photo.id}
                    >
                      <img
                        src={photo.apercu}
                        alt="AperÃ§u de l'ordonnance"
                      />

                      <button
                        type="button"
                        onClick={() => supprimerPhoto(photo.id)}
                        aria-label="Supprimer cette photo"
                        className="ordonnance-remove-photo"
                        disabled={chargement}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <p className="ordonnance-photo-count">
                {photos.length} photo(s) sÃ©lectionnÃ©e(s) sur 10 maximum
              </p>
            </div>

            {/* PHARMACIES */}
            <div className="ordonnance-form-group">
              <label className="ordonnance-label">
                Pharmacies destinataires
              </label>

              <p className="ordonnance-help">
                SÃ©lectionne une ou plusieurs pharmacies qui recevront
                ton ordonnance.
              </p>

              {pharmacies.length === 0 ? (
                <p className="ordonnance-help">
                  Aucune pharmacie disponible pour le moment.
                </p>
              ) : (
                <div className="ordonnance-pharmacies-list">
                  {pharmacies.map((pharmacie) => (
                    <label
                      className="ordonnance-pharmacie-option"
                      key={pharmacie._id}
                    >
                      <input
                        type="checkbox"
                        checked={pharmaciesSelectionnees.includes(
                          pharmacie._id
                        )}
                        onChange={() => gererPharmacie(pharmacie._id)}
                        disabled={chargement}
                      />

                      <span>
                        <strong>{pharmacie.nom}</strong>

                        <small>
                          {pharmacie.quartier}, {pharmacie.ville}
                        </small>
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* CONSENTEMENT */}
            <div className="ordonnance-consentement">
              <label>
                <input
                  type="checkbox"
                  checked={consentement}
                  onChange={(e) => setConsentement(e.target.checked)}
                  disabled={chargement}
                />

                <span>
                  J'accepte que les photos de mon ordonnance et les
                  informations de santÃ© qu'elles contiennent soient
                  transmises aux pharmacies que j'ai sÃ©lectionnÃ©es,
                  afin qu'elles puissent traiter ma demande.
                </span>
              </label>
            </div>

            {/* ERREUR */}
            {erreur && (
              <p className="ordonnance-error">
                {erreur}
              </p>
            )}

            {/* CONFIRMATION */}
            {message && (
              <p className="ordonnance-success">
                <CheckCircle size={18} />
                {message}
              </p>
            )}

            {/* BOUTON D'ENVOI */}
            <button
              type="submit"
              className="ordonnance-submit-button"
              disabled={chargement || chargementPhotos}
            >
              {chargement ? (
                <>
                  <LoaderCircle size={18} />
                  Envoi en cours...
                </>
              ) : (
                "Envoyer mon ordonnance"
              )}
            </button>

          </form>
        </section>
      )}

      {/* HISTORIQUE */}
      <section className="ordonnances-history">
        <div className="ordonnances-section-title">
          <div>
            <h2>Historique de mes demandes</h2>
            <p>Retrouvez toutes vos ordonnances envoyÃ©es.</p>
          </div>
        </div>

        {chargementHistorique ? (
          <div className="ordonnances-empty">
            <LoaderCircle size={28} />
            <p>Chargement de votre historique...</p>
          </div>
        ) : ordonnances.length === 0 ? (
          <div className="ordonnances-empty">
            <div className="ordonnances-empty-icon">
              <ClipboardList size={38} />
            </div>

            <h3>Aucune ordonnance pour le moment</h3>

            <p>
              Vos ordonnances envoyÃ©es apparaÃ®tront ici.
              Vous pourrez suivre leur traitement et consulter
              les rÃ©ponses des pharmacies.
            </p>

            <span>
              <Clock size={15} />
              En attente de votre premiÃ¨re demande
            </span>
          </div>
        ) : (
          <div className="ordonnances-history-list">
            {ordonnances.map((ordonnance) => (
              <article
                className="ordonnance-history-card"
                key={ordonnance._id}
              >
                <div className="ordonnance-history-top">
                  <div className="ordonnances-empty-icon">
                    <FileText size={25} />
                  </div>

                  <div>
                    <h3>Demande d'ordonnance</h3>

                    <p>
                      EnvoyÃ©e le {formaterDate(ordonnance.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="ordonnance-history-infos">
                  <p>
                    <strong>Photos :</strong>{" "}
                    {ordonnance.photos?.length || 0}
                  </p>

                  <p>
                    <strong>Pharmacies :</strong>{" "}
                    {ordonnance.pharmaciesIds?.length || 0}
                  </p>
                </div>

                <p className="ordonnance-history-pharmacies">
                  <strong>Destinataires :</strong>{" "}
                  {obtenirNomsPharmacies(ordonnance.pharmaciesIds)}
                </p>

                <div className="ordonnance-history-status">
                  <Clock size={16} />
                  <span>{ordonnance.statut}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

export default MesOrdonnances;
