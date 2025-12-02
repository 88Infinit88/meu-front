"use client";

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Calendar, MapPin } from 'lucide-react';  // Importando ícones do Lucide React
import Link from 'next/link';

const EventList = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    // Fetch the events from the API
    axios.get('http://localhost:8080/api/v1/evento')
      .then((response) => {
        setEvents(response.data);
      })
      .catch((error) => {
        console.error('Erro ao buscar os eventos:', error);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4">
      {events.length > 0 && (
        <>
          {/* Destaque para o primeiro evento */}
          <div className="mb-8">
            <div className="bg-white shadow-xl rounded-lg p-6">
              <h2 className="text-3xl font-semibold">{events[0].nome}</h2>
              <p className="text-lg text-gray-700 mt-2">{events[0].descricao}</p>
              <div className="flex items-center mt-4 text-gray-500">
                <Calendar className="w-5 h-5 mr-2" />
                <span>{new Date(events[0].dataInicio).toLocaleString()}</span>
              </div>
              <div className="flex items-center mt-2 text-gray-500">
                <MapPin className="w-5 h-5 mr-2" />
                <span>{events[0].local}</span>
              </div>
            </div>
          </div>

          {/* Lista de eventos em miniatura */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {events.slice(1).map((evento) => (
              <div key={evento.id} className="bg-white shadow-lg rounded-lg p-4 hover:shadow-2xl transition duration-300">
                <Link href={`/evento/${evento.id}`}>
                
                    <h3 className="text-xl font-semibold">{evento.nome}</h3>
                    <div className="flex items-center text-gray-500 mt-2">
                      <MapPin className="w-5 h-5 mr-2" />
                      <span>{evento.local}</span>
                    </div>
                    <p className="text-sm text-gray-700 mt-2">{evento.descricao}</p>
               
                </Link>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default EventList;