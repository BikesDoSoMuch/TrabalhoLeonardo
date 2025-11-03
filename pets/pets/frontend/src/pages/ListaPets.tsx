import React, { useEffect, useState } from "react";

interface Pet {
  id: number;
  nome: string;
  especie: string;
}

export default function ListaPets() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const response = await fetch("http://localhost:8080/pets");
        if (!response.ok) throw new Error("Erro ao buscar pets");
        const data = await response.json();
        setPets(data);
      } catch (error) {
        console.error(error);
        alert("❌ Erro ao carregar a lista de pets.");
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, []);

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "20px",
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
        🐾 Lista de Pets
      </h2>

      {loading ? (
        <p style={{ textAlign: "center" }}>⏳ Carregando pets...</p>
      ) : pets.length === 0 ? (
        <p style={{ textAlign: "center" }}>Nenhum pet cadastrado ainda 🐕</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {pets.map((pet) => (
            <li
              key={pet.id}
              style={{
                backgroundColor: "#fff",
                padding: "15px",
                marginBottom: "10px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                boxShadow: "0 2px 5px rgba(0, 0, 0, 0.05)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <strong style={{ color: "#007bff" }}>{pet.nome}</strong>
                <p style={{ margin: 0, color: "#555" }}>{pet.especie}</p>
              </div>
              <span style={{ fontSize: "20px" }}>🐶</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
