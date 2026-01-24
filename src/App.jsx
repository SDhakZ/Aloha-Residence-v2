import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/header";
import Home from "./pages/Home/Home";
import Footer from "./components/layout/footer";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
