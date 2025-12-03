"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function EventoDetalhes() {
  const { id } = useParams();

  const [evento, setEvento] = useState(null);
  const [inscricoes, setInscricoes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Carregar Evento
  useEffect(() => {
    if (!id) return;

    async function fetchEvento() {
      try {
        const response = await fetch(`http://localhost:8080/api/v1/evento/${id}`);
        const data = await response.json();
        setEvento(data);
      } catch (err) {
        console.error("Erro ao buscar evento:", err);
      }
    }

    fetchEvento();
  }, [id]);

  // Carregar inscrições do evento
  useEffect(() => {
    if (!id) return;

    async function fetchInscricoes() {
      try {
        const response = await fetch(`http://localhost:8080/api/v1/inscricao/evento/${id}`);
        const data = await response.json();

        // Garante que é uma lista antes de setar
        setInscricoes(Array.isArray(data) ? data : []);

      } catch (err) {
        console.error("Erro ao buscar inscrições:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchInscricoes();
  }, [id]);

  // Inscrição simples (sem login)
  const handleInscricao = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/v1/inscricao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          evento: { id },
          usuario: { id: 1 } // ID fixo somente para testes
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Erro ao se inscrever");
        return;
      }

      alert("Inscrição realizada com sucesso!");

    } catch (error) {
      alert("Erro ao conectar ao servidor");
    }
  };

  if (!evento) return <p className="mt-24 text-center">Carregando evento...</p>;

  return (
    <div className="mt-24 max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <h1 className="text-4xl font-bold">{evento.nome}</h1>

      <img
        src={evento.linkImagem}
        alt="Imagem do evento"
        className="w-full h-64 object-cover rounded-lg mt-4"
      />

      <p className="mt-4 text-gray-700">{evento.descricao}</p>

      <p className="mt-2 font-semibold">Local: {evento.local}</p>

      <p className="mt-1 text-gray-600">
        Início: {evento.dataInicio}
        <br />
        Fim: {evento.dataFinal}
      </p>

      <button
        onClick={handleInscricao}
        className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
      >
        Inscrever-se
      </button>

      {/* INSCRIÇÕES */}
      <h2 className="text-2xl font-bold mt-10 mb-3">Inscrições</h2>

      {loading ? (
        <p>Carregando inscrições...</p>
      ) : inscricoes.length === 0 ? (
        <p>Ninguém inscrito ainda.</p>
      ) : (
        <ul className="space-y-3">
          {inscricoes.map((i) => (
            <li key={i.id} className="border p-3 rounded-lg shadow-sm">
              Usuário: {i.usuario?.nome || "Desconhecido"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
