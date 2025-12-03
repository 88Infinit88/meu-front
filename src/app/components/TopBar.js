"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function TopBar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* LOGO */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Events Manager
        </Link>

        {/* MENU */}
        <div className="flex gap-6 text-lg font-medium">

          <Link href="/" className="hover:text-blue-600 transition">
            Início
          </Link>

          <Link href="/evento/create" className="hover:text-blue-600 transition">
            Criar Evento
          </Link>

          {/* ✔️ BOTÃO CORRIGIDO */}
          <Link href="/inscricao" className="hover:text-blue-600 transition">
            Inscrever
          </Link>

          <Link href="/login" className="hover:text-blue-600 transition">
            Entrar
          </Link>
        </div>
      </div>
    </nav>
  );
}
