import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/header";
import Home from "./pages/Home/Home";
import Footer from "./components/layout/footer";
import Residence from "./pages/Residence/Residence";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/residence" element={<Residence />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
