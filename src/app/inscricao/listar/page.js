"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { Calendar, User, MapPin } from "lucide-react";

export default function ListaInscricoes() {
  const [inscricoes, setInscricoes] = useState([]);
  const [erro, setErro] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/v1/inscricao")
      .then((response) => {
        setInscricoes(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erro ao carregar inscrições:", error);
        setErro("Não foi possível carregar as inscrições.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center mt-20 text-lg text-gray-600">Carregando...</p>;
  }

  if (erro) {
    return <p className="text-center mt-20 text-lg text-red-600">{erro}</p>;
  }

  if (inscricoes.length === 0) {
    return <p className="text-center mt-20 text-gray-600">Nenhuma inscrição encontrada.</p>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Inscrições Realizadas</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {inscricoes.map((inscricao) => (
          <div
            key={inscricao.id}
            className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition"
          >
            {/* Nome do Evento */}
            <h2 className="text-2xl font-semibold mb-3">
              {inscricao.evento?.nome || "Evento desconhecido"}
            </h2>

            {/* Local */}
            <div className="flex items-center text-gray-600 mb-2">
              <MapPin className="w-5 h-5 mr-2" />
              <span>{inscricao.evento?.local || "Local não informado"}</span>
            </div>

            {/* Datas */}
            <div className="flex items-center text-gray-600 mb-2">
              <Calendar className="w-5 h-5 mr-2" />
              <span>
                {inscricao.evento?.dataInicio
                  ? new Date(inscricao.evento.dataInicio).toLocaleString("pt-BR")
                  : "Data não informada"}
              </span>
            </div>

            {/* Usuário */}
            <div className="flex items-center text-gray-800 mt-4">
              <User className="w-5 h-5 mr-2" />
              <span>
                {inscricao.usuario?.nome} — {inscricao.usuario?.email}
              </span>
            </div>

            {/* Botão ver evento */}
            <Link
              href={`/evento/${inscricao.evento?.id}`}
              className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            >
              Ver evento
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
