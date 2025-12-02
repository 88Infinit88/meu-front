"use client";
import React, { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    senha: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setErrors({});

    try {
      const response = await fetch("http://localhost:8080/api/v1/usuario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      // Erros de validação vindos do Spring
      if (!response.ok) {
        setErrors(data.errors || {});
        return;
      }

      alert("Login realizado com sucesso!");

    } catch (error) {
      console.error("Erro ao tentar logar:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
          Login
        </h1>

        <div className="space-y-4">

          {/* Email */}
          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="seuemail@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
              focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
          </div>

          {/* Senha */}
          <div>
            <label className="block font-medium mb-1">Senha</label>
            <input
              type="password"
              name="senha"
              value={form.senha}
              onChange={handleChange}
              placeholder="Digite sua senha"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
              focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.senha && (
              <p className="text-red-500 text-sm">{errors.senha}</p>
            )}
          </div>

          {/* Botão */}
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold 
            shadow-md hover:bg-blue-700 transition"
          >
            Entrar
          </button>

        </div>
      </div>
    </div>
  );
}
