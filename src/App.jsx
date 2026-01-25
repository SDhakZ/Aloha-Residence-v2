import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/header";
import Home from "./pages/Home/Home";
import Footer from "./components/layout/footer";
import Residence from "./pages/Residence/Residence";
import Amenities from "./pages/Amenities/Amenities";
import Layouts from "./pages/Layouts/Layouts";
import Contact from "./pages/Contact/Contact";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/residence" element={<Residence />} />
        <Route path="/amenities" element={<Amenities />} />
        <Route path="/layouts" element={<Layouts />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
