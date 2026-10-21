"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative border-t border-amber-800/20 bg-white text-[#54230f]">
      {/* Decoración superior */}
      <div className="h-1 w-full bg-gradient-to-r from-amber-100 via-amber-500 to-amber-100" />

      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
        {/* Etiqueta de la miel */}
        <div className="mb-12 flex justify-center">
          <div className="relative w-full max-w-3xl">
            <Image
              src="/images/EtiquetaBote.png"
              alt="Etiqueta de O Colmear de Fabio, miel pura multifloral"
              width={929}
              height={405}
              className="h-auto w-full object-contain"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
        </div>

        {/* Línea decorativa */}
        <div className="mx-auto mb-10 flex max-w-xs items-center justify-center gap-4">
          <span className="h-px flex-1 bg-amber-700/30" />
          <span className="text-xl text-amber-600">✦</span>
          <span className="h-px flex-1 bg-amber-700/30" />
        </div>

        {/* Información */}
        <div className="grid grid-cols-1 gap-10 text-center sm:grid-cols-2 lg:grid-cols-3 lg:gap-12 lg:text-left">
          {/* Productor */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-amber-700">
              Elaborado por
            </h3>

            <p className="mb-2 text-lg font-semibold">
              Fabio González Alonso
            </p>

            <p className="text-sm leading-7 text-stone-600">
              Cód. REGA: ES320180044001
              <br />
              A Costeira · 32413
              <br />
              Carballeda de Avia
              <br />
              Ourense, Galicia
              <br />
              Origen: España
            </p>
          </div>

          {/* Producto */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-amber-700">
              Nuestra miel
            </h3>

            <p className="mb-3 text-lg font-semibold">
              Miel multifloral
            </p>

            <p className="text-sm leading-7 text-stone-600">
              Miel pura y natural
              <br />
              Peso neto: 1 kg
            </p>

            <div className="mt-4 inline-flex items-center rounded-full border border-amber-700/20 bg-amber-50 px-4 py-2">
              <span className="text-sm font-medium">
                De nuestras colmenas a tu hogar
              </span>
            </div>
          </div>

          {/* Conservación */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-amber-700">
              Información del producto
            </h3>

            <p className="text-sm leading-7 text-stone-600">
              <span className="font-semibold text-[#54230f]">
                Consumo preferente:
              </span>
              <br />
              Diciembre de 2027
            </p>

            <p className="mt-3 text-sm leading-7 text-stone-600">
              <span className="font-semibold text-[#54230f]">
                Lote:
              </span>{" "}
              N.º 1
            </p>
          </div>
        </div>

        {/* Separador inferior */}
        <div className="my-10 border-t border-amber-900/10" />

        {/* Cierre */}
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div>
            <p className="text-sm font-semibold tracking-wide">
              O COLMEAR DE FABIO
            </p>
            <p className="mt-1 text-xs italic text-stone-500">
              Miel pura, multifloral e natural.
            </p>
          </div>

          <p className="text-xs text-stone-500">
            © {new Date().getFullYear()} O Colmear de Fabio.
            Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}