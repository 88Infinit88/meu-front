"use client";
import React, { useState } from "react";

export default function CriarEvento() {
  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    tipo: "",
    local: "",
    dataInicio: "",
    dataFinal: "",
    linkEvento: "",
    linkImagem: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setErrors({});

    try {
      const response = await fetch("http://localhost:8080/api/v1/evento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors(data.errors || {});
        return;
      }

      alert("Evento criado com sucesso!");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen w-full flex justify-center p-6 bg-gray-50">
      <div className="w-full max-w-3xl shadow-xl p-4">
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold mb-4">Criar Evento</h1>

          <div className="grid grid-cols-1 gap-4">
            {/* Nome */}
            <div>
              <label className="block font-medium mb-1">Nome</label>
              <input
                name="nome"
                value={form.nome}
                onChange={handleChange}
                placeholder="Digite o nome do evento"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.nome && <p className="text-red-500 text-sm">{errors.nome}</p>}
            </div>

            {/* Descrição */}
            <div>
              <label className="block font-medium mb-1">Descrição</label>
              <textarea
                name="descricao"
                value={form.descricao}
                onChange={handleChange}
                placeholder="Descreva o evento"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.descricao && (
                <p className="text-red-500 text-sm">{errors.descricao}</p>
              )}
            </div>

            {/* Tipo */}
            <div>
              <label className="block font-medium mb-1">Tipo</label>
              <select
                name="tipo"
                value={form.tipo}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecione o tipo</option>
                <option value="ONLINE">ONLINE</option>
                <option value="PRESENCIAL">PRESENCIAL</option>
              </select>
              {errors.tipo && <p className="text-red-500 text-sm">{errors.tipo}</p>}
            </div>

            {/* Local */}
            <div>
              <label className="block font-medium mb-1">Local</label>
              <input
                name="local"
                value={form.local}
                onChange={handleChange}
                placeholder="Digite o local do evento"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.local && <p className="text-red-500 text-sm">{errors.local}</p>}
            </div>

            {/* Datas */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-medium mb-1">Data Início</label>
                <input
                  type="datetime-local"
                  name="dataInicio"
                  value={form.dataInicio}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.dataInicio && (
                  <p className="text-red-500 text-sm">{errors.dataInicio}</p>
                )}
              </div>

              <div>
                <label className="block font-medium mb-1">Data Final</label>
                <input
                  type="datetime-local"
                  name="dataFinal"
                  value={form.dataFinal}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.dataFinal && (
                  <p className="text-red-500 text-sm">{errors.dataFinal}</p>
                )}
              </div>
            </div>

            {/* Links */}
            <div>
              <label className="block font-medium mb-1">Link do Evento (opcional)</label>
              <input
                name="linkEvento"
                value={form.linkEvento}
                onChange={handleChange}
                placeholder="https://..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Link da Imagem (opcional)</label>
              <input
                name="linkImagem"
                value={form.linkImagem}
                onChange={handleChange}
                placeholder="https://..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Botão */}
          <button
            className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            onClick={handleSubmit}
          >
            Criar Evento
          </button>
        </div>
      </div>
    </div>
  );
}
