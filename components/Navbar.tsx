"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const cerrarMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] bg-white/80 backdrop-blur-md border-b border-amber-100">

      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link
          href="/"
          onClick={cerrarMenu}
          className="flex items-center gap-3"
        >
          <Image
            src="/images/ocolmearsinfondo.png"
            alt="O Colmear de Fabio"
            width={50}
            height={50}
          />

          <div>
            <p className="font-bold text-lg text-amber-900">
              O Colmear de Fabio
            </p>

            <p className="text-xs text-amber-700">
              Mel pura, natural e artesanal
            </p>
          </div>
        </Link>

        {/* =========================
            MENÚ DESKTOP
        ========================== */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-black">

          <Link href="/">
            Inicio
          </Link>

          <Link href="#historia">
            A nosa historia
          </Link>

          <Link href="#produtos">
            Produtos
          </Link>

          <Link href="#galeria">
            Galería
          </Link>

          <Link href="#contacto">
            Contacto
          </Link>

          <Link
            href="#contacto"
            className="bg-amber-600 text-white px-4 py-2 rounded-full hover:bg-amber-700 transition"
          >
            Mercar
          </Link>

        </div>

        {/* =========================
            BOTÓN MÓVIL
        ========================== */}
        <button
          type="button"
          aria-label={menuOpen ? "Pechar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden relative z-[110] flex items-center justify-center w-10 h-10 rounded-full text-amber-900 hover:bg-amber-100 transition"
        >

          {menuOpen ? (

            /* X */
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 6l12 12M18 6L6 18"
              />
            </svg>

          ) : (

            /* HAMBURGUESA */
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>

          )}

        </button>

      </nav>

      {/* =========================
          MENÚ MÓVIL
      ========================== */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 z-[105] bg-white border-t border-amber-100 shadow-xl md:hidden">

          <div className="flex flex-col px-6 py-6 gap-2">

            <Link
              href="/"
              onClick={cerrarMenu}
              className="px-4 py-3 rounded-xl text-center font-medium text-gray-900 hover:bg-amber-50 transition"
            >
              Inicio
            </Link>

            <Link
              href="#historia"
              onClick={cerrarMenu}
              className="px-4 py-3 rounded-xl text-center font-medium text-gray-900 hover:bg-amber-50 transition"
            >
              A nosa historia
            </Link>

            <Link
              href="#produtos"
              onClick={cerrarMenu}
              className="px-4 py-3 rounded-xl text-center font-medium text-gray-900 hover:bg-amber-50 transition"
            >
              Produtos
            </Link>

            <Link
              href="#galeria"
              onClick={cerrarMenu}
              className="px-4 py-3 rounded-xl text-center font-medium text-gray-900 hover:bg-amber-50 transition"
            >
              Galería
            </Link>

            <Link
              href="#contacto"
              onClick={cerrarMenu}
              className="px-4 py-3 rounded-xl text-center font-medium text-gray-900 hover:bg-amber-50 transition"
            >
              Contacto
            </Link>

            <Link
              href="#contacto"
              onClick={cerrarMenu}
              className="mt-2 bg-amber-600 text-white px-4 py-3 rounded-full text-center font-medium hover:bg-amber-700 transition"
            >
              Mercar
            </Link>

          </div>

        </div>
      )}

    </header>
  );
}