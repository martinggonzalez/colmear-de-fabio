"use client";

import { FormEvent } from "react";

export default function Contacto() {
  const telefono = "687205965";

  const abrirWhatsApp = (texto: string) => {
    const textoCodificado = encodeURIComponent(texto);

    const url = `https://wa.me/34687205965?text=${textoCodificado}`;

    // Abrimos WhatsApp en una nueva pestaña
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    const nombre = (
      form.elements.namedItem("nombre") as HTMLInputElement
    ).value.trim();

    const email = (
      form.elements.namedItem("email") as HTMLInputElement
    ).value.trim();

    const mensaje = (
      form.elements.namedItem("mensaje") as HTMLTextAreaElement
    ).value.trim();

    const texto = `Ola, son ${nombre}.

Email: ${email}

${mensaje}`;

    abrirWhatsApp(texto);
  };

  return (
    <main className="bg-white text-gray-900">

      {/* CABECERA */}
      <section className="bg-gradient-to-b from-amber-50 to-white py-24 px-6 text-center">

        <p className="uppercase tracking-widest text-sm text-amber-700">
          O Colmear de Fabio
        </p>

        <h1 className="text-5xl md:text-6xl font-bold mt-6">
          Contacta con nós
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
          Tes algunha dúbida sobre a nosa mel, os produtos ou os envíos?
          Estaremos encantados de falar contigo.
        </p>

      </section>

      {/* CONTACTO */}
      <section className="py-24 px-6">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">

          {/* INFORMACIÓN */}
          <div>

            <h2 className="text-3xl font-bold">
              ¿Falamos?
            </h2>

            <p className="mt-5 text-gray-600 leading-relaxed">
              Se queres saber máis sobre a nosa mel artesanal, facer un
              pedido ou simplemente coñecer un pouco máis sobre o noso
              traballo coas abellas, escríbenos ou chámanos.
            </p>

            {/* TELÉFONO */}
            <div className="mt-10 flex items-center gap-4">

              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-xl">
                📞
              </div>

              <div>

                <p className="text-sm text-gray-500">
                  Teléfono
                </p>

                <a
                  href={`tel:${telefono}`}
                  className="text-xl font-semibold text-amber-700 hover:text-amber-800 transition"
                >
                  {telefono}
                </a>

              </div>

            </div>

            {/* WHATSAPP */}
            <div className="mt-6 flex items-center gap-4">

              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-xl">
                💬
              </div>

              <div>

                <p className="text-sm text-gray-500">
                  WhatsApp
                </p>

                <button
                  type="button"
                  onClick={() =>
                    abrirWhatsApp(
                      "Ola! Gustaríame obter máis información sobre os vosos produtos."
                    )
                  }
                  className="text-xl font-semibold text-green-700 hover:text-green-800 transition"
                >
                  Escríbenos por WhatsApp
                </button>

              </div>

            </div>

            {/* ATENCIÓN */}
            <div className="mt-6 flex items-center gap-4">

              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-xl">
                🐝
              </div>

              <div>

                <p className="text-sm text-gray-500">
                  Atención directa
                </p>

                <p className="text-lg font-medium">
                  Produtor · Apicultor · Familiar
                </p>

              </div>

            </div>

          </div>

          {/* FORMULARIO */}
          <div className="bg-gray-50 rounded-3xl p-8 md:p-10 shadow-xl">

            <h2 className="text-2xl font-bold">
              Envíanos unha mensaxe
            </h2>

            <p className="mt-2 text-gray-600">
              Cubra o formulario e contactaremos contigo por WhatsApp.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5"
            >

              {/* NOMBRE */}
              <div>

                <label
                  htmlFor="nombre"
                  className="block text-sm font-medium mb-2"
                >
                  Nome
                </label>

                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  placeholder="O teu nome"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500"
                />

              </div>

              {/* EMAIL */}
              <div>

                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="O teu email"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500"
                />

              </div>

              {/* MENSAJE */}
              <div>

                <label
                  htmlFor="mensaje"
                  className="block text-sm font-medium mb-2"
                >
                  Mensaxe
                </label>

                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={5}
                  required
                  placeholder="En que podemos axudarche?"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                />

              </div>

              {/* BOTÓN */}
              <button
                type="submit"
                className="w-full bg-green-600 text-white px-6 py-3 rounded-full font-medium hover:bg-green-700 transition flex items-center justify-center gap-2"
              >
                <span className="text-lg">💬</span>
                Enviar por WhatsApp
              </button>

            </form>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center bg-amber-50">

        <h2 className="text-3xl md:text-4xl font-bold">
          A túa próxima dose de mel está a unha chamada
        </h2>

        <p className="mt-4 text-gray-600">
          Mel artesanal, directamente das nosas colmeas.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">

          <a
            href={`tel:${telefono}`}
            className="inline-block bg-amber-600 text-white px-8 py-3 rounded-full hover:bg-amber-700 transition"
          >
            📞 Chamar ao {telefono}
          </a>

          <button
            type="button"
            onClick={() =>
              abrirWhatsApp(
                "Ola! Gustaríame obter máis información sobre a vosa mel artesanal."
              )
            }
            className="inline-block bg-green-600 text-white px-8 py-3 rounded-full hover:bg-green-700 transition"
          >
            💬 WhatsApp
          </button>

        </div>

      </section>

    </main>
  );
}