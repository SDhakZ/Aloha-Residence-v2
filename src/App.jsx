import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/header";
import Home from "./pages/Home/Home";
import Footer from "./components/layout/footer";
import Residence from "./pages/Residence/Residence";
import Amenities from "./pages/Amenities/Amenities";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/residence" element={<Residence />} />
        <Route path="/amenities" element={<Amenities />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
