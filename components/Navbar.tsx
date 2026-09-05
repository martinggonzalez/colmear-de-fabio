import Link from "next/link";

import Image from "next/image";

export default function Navbar() {

  return (

    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-amber-100">

      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link href="/" className="flex items-center gap-3">

          <Image

            src="/images/ocolmearsinfondo.png"

            alt="O Colmear de Fabio"

            width={50}

            height={50}

          />

          <div>

            <p className="font-bold text-lg text-amber-900 ">

              O Colmear de Fabio

            </p>

            <p className="text-xs text-amber-700">

              Mel pura, natural e artesanal

            </p>

          </div>

        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-black">

          <Link href="/">Inicio</Link>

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

      </nav>

    </header>

  );

}