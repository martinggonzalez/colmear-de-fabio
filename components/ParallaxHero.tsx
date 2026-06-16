"use client";

import Image from "next/image";

import { useState, useEffect } from "react";

import { motion } from "framer-motion";

const images = [

  "/images/507E2931-7D10-4855-BFD7-F5383CEBC1B8_1_105_c.jpg",

  "/images/62301992-AB0B-48CB-8051-9F2C30F1F58D_1_105_c.jpeg",

  "/images/E821775B-1405-48A4-BB89-062C4F5BF90F_1_105_c.jpeg",

];

export default function ParallaxHero() {

  const [index, setIndex] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setIndex((prev) => (prev + 1) % images.length);

    }, 4000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div className="h-screen overflow-hidden relative">

      <motion.div

        className="flex h-full w-full"

        animate={{ x: `-${index * 100}%` }}

        transition={{ type: "tween", duration: 1 }}

      >

        {images.map((src, i) => (

          <div key={i} className="min-w-full h-screen relative">

            <Image

              src={src}

              alt="miel"

              fill

              className="object-cover"

            />

          </div>

        ))}

      </motion.div>

      {/* overlay */}

      <div className="absolute inset-0 bg-black/30" />

      {/* texto */}

      <div className="absolute inset-0 flex items-center justify-center">

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">

<h1 className="text-white text-5xl md:text-7xl font-bold">

  O Colmear de Fabio 🍯

</h1>

<p className="mt-6 text-white/90 text-lg md:text-2xl max-w-2xl">

  Mel artesanal galega. Producida con respecto polas abellas e pola natureza.

</p>

</div>

      </div>

    </div>

  );

}