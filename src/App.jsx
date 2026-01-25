import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/layout/header";
import Home from "./pages/Home/Home";
import Footer from "./components/layout/footer";
import Residence from "./pages/Residence/Residence";
import Amenities from "./pages/Amenities/Amenities";
import Layouts from "./pages/Layouts/Layouts";
import Contact from "./pages/Contact/Contact";
import TermsInfo from "./pages/TermsInfo/TermsInfo";
import TermsAndConditions from "./pages/TermsAndConditions/TermsAndConditions";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <Header />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/residence" element={<Residence />} />
        <Route path="/amenities" element={<Amenities />} />
        <Route path="/layouts" element={<Layouts />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<TermsInfo />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
