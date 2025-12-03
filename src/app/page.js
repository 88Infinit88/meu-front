"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Calendar, MapPin } from "lucide-react";
import Link from "next/link";

export default function EventList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/v1/evento")
      .then((response) => {
        setEvents(response.data);
      })
      .catch((error) => {
        console.error("Erro ao buscar eventos:", error);
      });
  }, []);

  if (events.length === 0) {
    return <p className="text-center mt-20 text-gray-600">Nenhum evento encontrado.</p>;
  }

  return (
    <div className="max-w-7xl mx-auto p-6">

      {/* ---------- EVENTO EM DESTAQUE ---------- */}
      <div className="bg-white shadow-xl rounded-xl overflow-hidden mb-10">
        {events[0].linkImagem && (
          <img
            src={events[0].linkImagem}
            alt={events[0].nome}
            className="w-full h-96 object-cover"
          />
        )}

        <div className="p-6">
          <h1 className="text-4xl font-bold">{events[0].nome}</h1>
          <p className="text-gray-700 text-lg mt-2">{events[0].descricao}</p>

          <div className="flex items-center mt-4 text-gray-600">
            <Calendar className="w-5 h-5 mr-2" />
            <span>{new Date(events[0].dataInicio).toLocaleString("pt-BR")}</span>
          </div>

          <div className="flex items-center mt-2 text-gray-600">
            <MapPin className="w-5 h-5 mr-2" />
            <span>{events[0].local}</span>
          </div>

          <Link
            className="inline-block mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            href={`/evento/${events[0].id}`}
          >
            Ver detalhes
          </Link>
        </div>
      </div>

      {/* ---------- LISTA DE MINIATURAS ---------- */}
      <h2 className="text-2xl font-semibold mb-4">Próximos eventos</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.slice(1).map((evento) => (
          <Link
            href={`/evento/${evento.id}`}
            key={evento.id}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition"
          >
            {evento.linkImagem && (
              <img
                src={evento.linkImagem}
                alt={evento.nome}
                className="w-full h-48 object-cover"
              />
            )}

            <div className="p-4">
              <h3 className="text-xl font-semibold">{evento.nome}</h3>

              <div className="flex items-center text-gray-500 mt-2">
                <MapPin className="w-5 h-5 mr-2" />
                <span>{evento.local}</span>
              </div>

              <p className="text-gray-700 text-sm mt-2 line-clamp-3">
                {evento.descricao}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
