import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import Pharmacies from "../components/Pharmacies";
import CategoriesMedicaments from "../components/medicaments/CategoriesMedicaments";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SearchBar />
      <Pharmacies />
      <CategoriesMedicaments />
      <Footer />
    </>
  );
}

export default Home;
