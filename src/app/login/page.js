"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = () => {
    router.push("/"); // Ajuste caso use autenticação depois
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-10 border border-gray-200">
        
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
          Entrar
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Acesse sua conta para continuar
        </p>

        <div className="space-y-5">

          {/* Email */}
          <div>
            <label className="block font-semibold mb-1 text-gray-700">
              Email
            </label>
            <input
              type="email"
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Digite seu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Senha */}
          <div>
            <label className="block font-semibold mb-1 text-gray-700">
              Senha
            </label>
            <input
              type="password"
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
          </div>

          {/* Botão */}
          <button
            className="w-full bg-blue-600 text-white font-semibold p-3 rounded-lg text-lg hover:bg-blue-700 transition-all shadow-md"
            onClick={handleLogin}
          >
            Entrar
          </button>

        </div>

        {/* Link para cadastro */}
        <p className="text-center text-gray-600 mt-6">
          Não tem conta?{" "}
          <span
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
            onClick={() => router.push("/login/cadastrar")}
          >
            Cadastre-se
          </span>
        </p>
      </div>
    </div>
  );
}
