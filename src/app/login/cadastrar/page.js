"use client";
import { useState } from "react";
import Link from "next/link";

export default function CadastrarUsuario() {
  const [form, setForm] = useState({
    email: "",
    senha: "",
    nome: "",
    cpf: "",
    telefone: "",
    tipo: "",
    dataNascimento: "",
  });

  const [errors, setErrors] = useState({});

  // Atualiza os campos
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Envia para o backend
  const handleSubmit = async () => {
    setErrors({});

    // Converte data para dd/MM/yyyy (Spring exige este padrão)
    const dataConvertida =
      form.dataNascimento.split("-").reverse().join("/");

    const payload = {
      ...form,
      dataNascimento: dataConvertida,
    };

    try {
      const response = await fetch(
        "http://localhost:8080/api/v1/usuario",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setErrors(data.errors || {});
        return;
      }

      alert("Usuário cadastrado com sucesso!");
    } catch (error) {
      console.error("Erro ao cadastrar usuário:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-white to-purple-200 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-xl">
        <h1 className="text-3xl font-bold text-center mb-6 text-purple-700">
          Cadastrar Usuário
        </h1>

        <div className="space-y-4">

          {/* Email */}
          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="email@exemplo.com"
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500"
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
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
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500"
            />
            {errors.senha && <p className="text-red-500 text-sm">{errors.senha}</p>}
          </div>

          {/* Nome */}
          <div>
            <label className="block font-medium mb-1">Nome</label>
            <input
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Seu nome"
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500"
            />
            {errors.nome && <p className="text-red-500 text-sm">{errors.nome}</p>}
          </div>

          {/* CPF */}
          <div>
            <label className="block font-medium mb-1">CPF</label>
            <input
              name="cpf"
              value={form.cpf}
              onChange={handleChange}
              placeholder="000.000.000-00"
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500"
            />
            {errors.cpf && <p className="text-red-500 text-sm">{errors.cpf}</p>}
          </div>

          {/* Telefone */}
          <div>
            <label className="block font-medium mb-1">Telefone</label>
            <input
              name="telefone"
              value={form.telefone}
              onChange={handleChange}
              placeholder="(00) 00000-0000"
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500"
            />
            {errors.telefone && <p className="text-red-500 text-sm">{errors.telefone}</p>}
          </div>

          {/* Tipo */}
          <div>
            <label className="block font-medium mb-1">Tipo de Usuário</label>
            <select
              name="tipo"
              value={form.tipo}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Selecione</option>
              <option value="ADMIN">ADMIN</option>
              <option value="CLIENTE">CLIENTE</option>
              <option value="GERENTE">GERENTE</option>
            </select>
            {errors.tipo && <p className="text-red-500 text-sm">{errors.tipo}</p>}
          </div>

          {/* Data de nascimento */}
          <div>
            <label className="block font-medium mb-1">Data de Nascimento</label>
            <input
              type="date"
              name="dataNascimento"
              value={form.dataNascimento}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500"
            />
            {errors.dataNascimento && (
              <p className="text-red-500 text-sm">{errors.dataNascimento}</p>
            )}
          </div>

          {/* Botão */}
          <button
            onClick={handleSubmit}
            className="w-full bg-purple-600 text-white py-2 rounded-lg shadow hover:bg-purple-700 transition"
          >
            Cadastrar Usuário
          </button>

          {/* Voltar */}
          <Link
            href="/login"
            className="w-full block text-center mt-2 text-purple-700 hover:underline"
          >
            Voltar ao login
          </Link>

        </div>
      </div>
    </div>
  );
}
