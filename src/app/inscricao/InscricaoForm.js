"use client";
import React, { useState, useEffect } from "react";

export default function InscricaoForm() {
  const [form, setForm] = useState({
    eventoId: "",
    usuarioId: "",
  });

  const [eventos, setEventos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetch("http://localhost:8080/api/v1/evento")
      .then((res) => res.json())
      .then(setEventos)
      .catch(console.error);

    fetch("http://localhost:8080/api/v1/usuario")
      .then((res) => res.json())
      .then(setUsuarios)
      .catch(console.error);
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setErrors({});

    const payload = {
      evento: { id: Number(form.eventoId) },
      usuario: { id: Number(form.usuarioId) },
    };

    try {
      const response = await fetch("http://localhost:8080/api/v1/inscricao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors(data.errors || {});
        return;
      }

      alert("Inscrição realizada com sucesso!");
      setForm({ eventoId: "", usuarioId: "" });

    } catch (error) {
      console.error("Erro ao inscrever:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
          Inscrição em Evento
        </h1>

        <div className="space-y-4">

          <div>
            <label className="block font-medium mb-1">Evento</label>
            <select
              name="eventoId"
              value={form.eventoId}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
            >
              <option value="">Selecione um evento</option>
              {eventos.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.nome}
                </option>
              ))}
            </select>
            {errors.evento && (
              <p className="text-red-500 text-sm">{errors.evento}</p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-1">Usuário</label>
            <select
              name="usuarioId"
              value={form.usuarioId}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
            >
              <option value="">Selecione um usuário</option>
              {usuarios.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.email}
                </option>
              ))}
            </select>
            {errors.usuario && (
              <p className="text-red-500 text-sm">{errors.usuario}</p>
            )}
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Realizar Inscrição
          </button>

        </div>
      </div>
    </div>
  );
}
