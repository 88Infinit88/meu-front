"use client";
import Link from "next/link";
import { Home, PlusCircle, LogIn } from "lucide-react";
import { useEffect, useState } from "react";

export default function TopBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-md ${
        scrolled ? "bg-white/70 shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Left side */}
        <div className="flex items-center space-x-3">
          <Link href="/" className="flex items-center space-x-2">
            <Home className="w-6 h-6" />
            <span className="font-semibold text-lg">Events Manager</span>
          </Link>
        </div>

        {/* Center */}
        <div>
          <Link
            href="/evento/create"
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
          >
            <PlusCircle className="w-5 h-5" />
            <span>Cadastrar Evento</span>
          </Link>
        </div>

        <div>
          <Link
            href="/inscricao"
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
          >
            <PlusCircle className="w-5 h-5" />
            <span>Inscrever-se</span>
          </Link>
        </div>

        {/* Right side */}
        <div>
          <Link
            href="/login"
            className="flex items-center space-x-2 px-4 py-2 bg-gray-800 text-white rounded-xl shadow hover:bg-gray-900 transition"
          >
            <LogIn className="w-5 h-5" />
            <span>Entrar</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
