import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Pharmacies from "./pages/pharmacien/Pharmacies";
import DetailsPharmacie from "./pages/pharmacien/DetailsPharmacie";
import Medicaments from "./pages/medicaments/Medicaments";
import DetailsMedicament from "./pages/medicaments/DetailsMedicament";
import ResultatsRecherche from "./pages/recherche/ResultatsRecherche";
import APropos from "./pages/apropos/Apropos";
import Connexion from "./pages/auth/Connexion";
import Inscription from "./pages/auth/Inscription";

import EspacePatient from "./pages/patient/EspacePatient";
import MesOrdonnances from "./pages/patient/MesOrdonnances";
import EspacePharmacien from "./pages/pharmacien/EspacePharmacien";
import EspaceAdmin from "./pages/admin/EspaceAdmin";

import SplashScreen from "./components/SplashScreen";

// VÃ©rifier si l'utilisateur a le bon rÃ´le
function RouteProtegee({ roleAutorise, children }) {
  const token = localStorage.getItem("token");
  const utilisateurStocke = localStorage.getItem("utilisateur");

  if (!token || !utilisateurStocke) {
    return <Navigate to="/connexion" replace />;
  }

  let utilisateur;

  try {
    utilisateur = JSON.parse(utilisateurStocke);
  } catch {
    return <Navigate to="/connexion" replace />;
  }

  if (utilisateur.role !== roleAutorise) {
    const destinations = {
      patient: "/espace-patient",
      pharmacien: "/espace-pharmacien",
      admin: "/admin",
    };

    return (
      <Navigate to={destinations[utilisateur.role] || "/connexion"} replace />
    );
  }

  return children;
}

function App() {
  const [afficherSplash, setAfficherSplash] = useState(
    () => window.matchMedia("(max-width: 1024px)").matches,
  );

  useEffect(() => {
    if (!afficherSplash) return;

    const timer = setTimeout(() => {
      setAfficherSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [afficherSplash]);

  return (
    <BrowserRouter>
      {afficherSplash && <SplashScreen />}

      <Routes>
        {/* Pages publiques */}
        <Route path="/" element={<Home />} />
        <Route path="/pharmacies" element={<Pharmacies />} />
        <Route path="/pharmacies/:id" element={<DetailsPharmacie />} />
        <Route path="/medicaments" element={<Medicaments />} />
        <Route path="/medicaments/:id" element={<DetailsMedicament />} />
        <Route path="/recherche" element={<ResultatsRecherche />} />
        <Route path="/apropos" element={<APropos />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />

        {/* Espace patient */}
        <Route
          path="/espace-patient"
          element={
            <RouteProtegee roleAutorise="patient">
              <EspacePatient />
            </RouteProtegee>
          }
        />
        <Route
          path="/espace-patient/ordonnances"
          element={
            <RouteProtegee roleAutorise="patient">
              <MesOrdonnances />
            </RouteProtegee>
          }
        />

        {/* Espace pharmacien */}
        <Route
          path="/espace-pharmacien"
          element={
            <RouteProtegee roleAutorise="pharmacien">
              <EspacePharmacien />
            </RouteProtegee>
          }
        />

        {/* Espace administrateur */}
        <Route
          path="/admin"
          element={
            <RouteProtegee roleAutorise="admin">
              <EspaceAdmin />
            </RouteProtegee>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

