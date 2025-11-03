import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CadastroPet from "./pages/CadastroPet";
import ListaPets from "./pages/ListaPets";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<h2 style={{ padding: "20px" }}>Bem-vindo ao Sistema de Pets 🐶</h2>} />
        <Route path="/cadastro" element={<CadastroPet />} />
        <Route path="/lista" element={<ListaPets />} />
      </Routes>
    </Router>
  );
}
