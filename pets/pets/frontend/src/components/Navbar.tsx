import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px", background: "#eee" }}>
      <Link to="/">🏠 Início</Link>
      <Link to="/cadastro">➕ Cadastrar Pet</Link>
      <Link to="/lista">📋 Lista de Pets</Link>
    </nav>
  );
}
