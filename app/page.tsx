import Link from "next/link";
import ParallaxHero from "@/components/ParallaxHero";
import Image from "next/image";
import Galeria from "@/components/filePage";
import Contacto from "@/components/ContactoPage";
import Footer from "@/components/FooterPage";

export default function Home() {

  return (

    <main className="bg-white text-gray-900">

      {/* HERO */}
      <ParallaxHero />

      <section id="produtos" className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-b from-amber-50 to-white">

        <div className="max-w-3xl text-center">

          <p className="uppercase tracking-widest text-sm text-amber-700">

            Mel artesanal · Produción familiar

          </p>

          <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">

            Mel pura directamente das nosas colmeas

          </h1>

          <p className="mt-6 text-lg text-gray-600">

            Sen procesos industriais. Sen mesturas. Só mel natural recollida con respecto polas abellas e pola natureza.

          </p>

          <div className="mt-10 flex gap-4 justify-center">
            {/* 
            <Link

              href="#productos"

              className="bg-amber-600 text-white px-6 py-3 rounded-full hover:bg-amber-700 transition"

            >

              Ver produtos

            </Link>
            */}

            <Link

              href="#contacto"

              className="bg-amber-600 text-white px-6 py-3 rounded-full hover:bg-amber-700 transition"

            >

              Mercar agora 10 €

            </Link>

          </div>

          {/* Vista previa de produtos */}

<div className="mt-16 flex justify-center items-end gap-6">



<div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-center">
    {/* Tarro izquierdo */}
    <div className="relative hover:-translate-y-2 transition duration-300">

      <Image

        src="/images/IMG_3235.png"

        alt="Tarro de mel vista esquerda"

        width={230}

        height={290}

        className="drop-shadow-2xl"

        style={{backgroundColor: "transparent" }}

      />

      <p className="mt-3 text-sm font-medium text-gray-600">
      1kg / 10€
      </p>

    </div>

    {/* Tarro centro */}
    <div className="relative hover:-translate-y-2 transition duration-300">

      <Image

        src="/images/IMG_3236.png"

        alt="Tarro de mel vista centrada"

        width={230}

        height={290}

        className="drop-shadow-2xl"

        style={{backgroundColor: "transparent" }}

      />

      <p className="mt-3 text-sm font-medium text-gray-600">

      1kg / 10€

      </p>

    </div>
    {/* Tarro centro */}
    <div className="relative hover:-translate-y-2 transition duration-300">

      <Image

        src="/images/IMG_3237.png"

        alt="Tarro de mel vista derecha"

        width={210}

        height={270}

        className="drop-shadow-2xl"

        style={{backgroundColor: "transparent" }}


      />

      <p className="mt-3 text-sm font-medium text-gray-600">
      1kg / 10€
      </p>

    </div>
    </div>
</div>

        </div>

      </section>

      {/* FRASE */}
      {/*
      <section className="py-12 px-1 text-center max-w-4xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-semibold leading-relaxed">

          “A mel non se fabrica, coídase. Nós só acompañamos o proceso natural.”

        </h2>

      </section>
      */}

      {/* FEATURES */}
      {/*
      <section className="grid md:grid-cols-2 gap-12 px-10 py-24 bg-gray-50 text-center">

        <div>

          <h3 className="text-xl font-semibold">🐝 Natural</h3>

          <p className="mt-3 text-gray-600">

            Sen aditivos nin procesos industriais.

          </p>

        </div>

        <div>

          <h3 className="text-xl font-semibold">🌿 Local</h3>

          <p className="mt-3 text-gray-600">

            Produción familiar e sostible.

          </p>

        </div>
      
      </section>
      }
      
      {/* HISTORIA */}

      <section className="py-32 px-6 max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center" id="historia">

        <div className="overflow-hidden rounded-2xl shadow-2xl">

<video

  className="w-full h-80 object-cover"

  autoPlay

  muted

  loop

  playsInline

>

  <source src="/videos/videoColmea780.mp4" type="video/mp4" />

  O teu navegador non soporta vídeos HTML5.

</video>

</div>
        <div>

          <h2 className="text-3xl font-bold">

            A nosa historia

          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">

          Todo comezou con dúas colmeas.

Fabio herdou dun tío a responsabilidade e o privilexio de coidar as súas abellas. Os comezos non foron doados: pouco despois de empezar, aquelas primeiras colmeas perderon a vida. Para moitos tería sido o final da aventura, pero para el foi só o principio.

Lonxe de renderse, decidiu aprender, mellorar e volver intentalo. Con paciencia, respecto pola natureza e moitas horas de traballo, foi construíndo pouco a pouco o seu propio camiño na apicultura.

Hoxe, despois de máis de quince anos de dedicación, O Colmear de Fabio conta con preto de medio cento de colmeas creadas e coidadas por el mesmo. Cada tarro de mel é o reflexo desa historia: esforzo, aprendizaxe e amor por un oficio transmitido de xeración en xeración.

          </p>
{/*
          <Link

            href="/productos"

            className="inline-block mt-6 text-amber-700 font-medium"

          >

            Ver catálogo →

          </Link>
 */}
        </div>

      </section>

      {/* GALERIA */}
      <section id="galeria">
        <Galeria />
      </section>

      {/* CONTACTO */}
      <section id="contacto">
        <Contacto />
      </section>

      {/* CONTACTO */}
      <section id="footer">
        <Footer />
      </section>

      {/* CTA FINAL */}
      {/*
      <section className="py-32 text-center bg-amber-50">

        <h2 className="text-4xl font-bold">

          Descobre a diferenza da mel real

        </h2>

        <p className="mt-4 text-gray-600">

          Pequenas producións · Calidade artesanal · Sabor auténtico

        </p>

        <Link

          href="/productos"

          className="inline-block mt-8 bg-amber-600 text-white px-8 py-3 rounded-full hover:bg-amber-700 transition"

        >

          Ver produtos

        </Link>

      </section>
      */}
    </main>

  );

}