import Image from "next/image";

const images = [

  {

    src: "/images/BEBA9EC6-41E7-47ED-99FD-4CCF5BE7B657_1_105_c.jpeg",

    alt: "As colmeas de O Colmear de Fabio",

  },

  {

    src: "/images/54975D2D-E8BC-4E83-8132-8EC9AC68FC6E_1_105_c.jpeg",

    alt: "Abellas nas flores",

  },

  {

    src: "/images/62301992-AB0B-48CB-8051-9F2C30F1F58D_1_105_c.jpeg",

    alt: "Fabio coidando as súas colmeas",

  },

  {

    src: "/images/507E2931-7D10-4855-BFD7-F5383CEBC1B8_1_105_c.jpg",

    alt: "Mel de O Colmear de Fabio",

  },

  {

    src: "/images/IMG_3231.png",

    alt: "Mel de O Colmear de Fabio",

  },

  {

    src: "/images/IMG_3242.png",

    alt: "Mel de O Colmear de Fabio",

  },

  {

    src: "/images/IMG_3243.png",

    alt: "Mel de O Colmear de Fabio",

  },

];

export default function Galeria() {

  return (

    <main className="min-h-screen bg-stone-50 pt-8 pb-24 px-6">

      <section className="max-w-7xl mx-auto">

        <div className="text-center max-w-2xl mx-auto mb-16">

          <p className="uppercase tracking-[0.2em] text-sm text-amber-700">

            O noso día a día

          </p>

          <h1 className="text-4xl md:text-6xl font-bold mt-4 text-gray-900">

            A nosa galería

          </h1>

          <p className="mt-6 text-gray-600 leading-relaxed">

            Unha pequena mostra do noso traballo, das nosas colmeas

            e da natureza que fai posible cada tarro de mel.

          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {images.map((image) => (

            <div

              key={image.src}

              className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white"

            >

              <Image

                src={image.src}

                alt={image.alt}

                fill

                className="object-cover transition duration-700 hover:scale-105"

              />

            </div>

          ))}

        </div>

      </section>

    </main>

  );

}