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

  const formatarData = (data) => {
    if (!data) return "";
    const [date, time] = data.split("T");
    const [ano, mes, dia] = date.split("-");
    return `${dia}/${mes}/${ano} ${time}`;
  };

  const handleSubmit = async () => {
    setErrors({});

    const body = {
      ...form,
      dataInicio: formatarData(form.dataInicio),
      dataFinal: formatarData(form.dataFinal),
    };

    try {
      const response = await fetch("http://localhost:8080/api/v1/evento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors(data.errors || {});
        return;
      }

      alert("Evento criado com sucesso!");
    } catch (error) {
      console.error(error);
      alert("Erro ao conectar com o servidor.");
    }
  };

  return (
    <div className="min-h-screen w-full flex justify-center p-8 bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="w-full max-w-3xl bg-white shadow-2xl rounded-2xl p-8 border border-gray-200">
        
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
          Criar Novo Evento
        </h1>

        <p className="text-center text-gray-500 mb-10">
          Preencha as informações abaixo para cadastrar seu evento.
        </p>

        <div className="space-y-6">
          
          {/* Nome */}
          <div>
            <label className="block font-semibold mb-1 text-gray-700">Nome do Evento</label>
            <input
              name="nome"
              value={form.nome}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Digite o nome do evento"
            />
            {errors.nome && <p className="text-red-500 text-sm mt-1">{errors.nome}</p>}
          </div>

          {/* Descrição */}
          <div>
            <label className="block font-semibold mb-1 text-gray-700">Descrição</label>
            <textarea
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none h-28"
              placeholder="Descreva o evento"
            />
            {errors.descricao && <p className="text-red-500 text-sm mt-1">{errors.descricao}</p>}
          </div>

          {/* Tipo */}
          <div>
            <label className="block font-semibold mb-1 text-gray-700">Tipo de Evento</label>
            <select
              name="tipo"
              value={form.tipo}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="">Selecione o tipo</option>
              <option value="CONGRESSO">Congresso</option>
              <option value="TREINAMENTO">Treinamento</option>
              <option value="WORKSHOP">Workshop</option>
              <option value="IMERSÃO">Imersão</option>
              <option value="REUNIÃO">Reunião</option>
              <option value="HACKATON">Hackaton</option>
              <option value="STARTUP">Startup</option>
            </select>
            {errors.tipo && <p className="text-red-500 text-sm mt-1">{errors.tipo}</p>}
          </div>

          {/* Local */}
          <div>
            <label className="block font-semibold mb-1 text-gray-700">Local</label>
            <input
              name="local"
              value={form.local}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Ex: São Paulo, Online..."
            />
            {errors.local && <p className="text-red-500 text-sm mt-1">{errors.local}</p>}
          </div>

          {/* Datas */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block font-semibold mb-1 text-gray-700">Data Início</label>
              <input
                type="datetime-local"
                name="dataInicio"
                value={form.dataInicio}
                onChange={handleChange}
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              {errors.dataInicio && <p className="text-red-500 text-sm mt-1">{errors.dataInicio}</p>}
            </div>

            <div>
              <label className="block font-semibold mb-1 text-gray-700">Data Final</label>
              <input
                type="datetime-local"
                name="dataFinal"
                value={form.dataFinal}
                onChange={handleChange}
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              {errors.dataFinal && <p className="text-red-500 text-sm mt-1">{errors.dataFinal}</p>}
            </div>
          </div>

          {/* Links */}
          <div>
            <label className="block font-semibold mb-1 text-gray-700">Link do Evento</label>
            <input
              name="linkEvento"
              value={form.linkEvento}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="https://..."
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-gray-700">Link da Imagem</label>
            <input
              name="linkImagem"
              value={form.linkImagem}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="https://..."
            />
          </div>

          {/* Botão */}
          <button
            className="w-full mt-6 bg-blue-600 text-white font-semibold p-3 rounded-lg text-lg hover:bg-blue-700 transition-all shadow-md"
            onClick={handleSubmit}
          >
            Criar Evento
          </button>
        </div>
      </div>
    </div>
  );
}
