import React, { useState } from "react";

export default function CadastroPet() {
  const [nome, setNome] = useState("");
  const [especie, setEspecie] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const pet = { nome, especie };

    try {
      const response = await fetch("http://localhost:8080/pets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pet),
      });

      if (response.ok) {
        alert("🐾 Pet cadastrado com sucesso!");
        setNome("");
        setEspecie("");
      } else {
        alert("⚠️ Erro ao cadastrar o pet.");
      }
    } catch (error) {
      alert("❌ Erro de conexão com o servidor.");
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "40px auto",
        padding: "30px",
        backgroundColor: "#f8f9fa",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#333",
        }}
      >
        🐶 Cadastro de Pet
      </h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
              color: "#444",
            }}
          >
            Nome:
          </label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "8px 10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
              color: "#444",
            }}
          >
            Espécie:
          </label>
          <input
            type="text"
            value={especie}
            onChange={(e) => setEspecie(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "8px 10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "6px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseOver={(e) =>
            ((e.target as HTMLButtonElement).style.backgroundColor = "#0056b3")
          }
          onMouseOut={(e) =>
            ((e.target as HTMLButtonElement).style.backgroundColor = "#007bff")
          }
        >
          Cadastrar Pet
        </button>
      </form>
    </div>
  );
}
