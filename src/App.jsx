
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Services from "./Pages/Services/Services";
import Contact from "./Pages/Contact/Contact";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import Team from "./Pages/Team/Team";
import Gallery from "./Pages/Gallery/Gallery";
import Prices from "./Pages/Price/Price";
import DynamicWebsite from "./Pages/Price/DynamicWebsite";
import ComboPack from "./Pages/Price/ComboPack";
import Product from "./Pages/Product/Product";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/team" element={<Team />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/price" element={<Prices />} />
        <Route path="/price/dynamic-website" element={<DynamicWebsite />} />
        <Route path="/price/combo-pack" element={<ComboPack />} />
        <Route path="/product" element={<Product />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
