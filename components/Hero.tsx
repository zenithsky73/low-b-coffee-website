"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const { scrollY } = useScroll();

  const backgroundY = useTransform(scrollY, [0, 600], [0, 160]);
  const contentY = useTransform(scrollY, [0, 600], [0, -80]);
  const contentOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="relative h-screen overflow-hidden">
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 scale-110"
      >
        <Image
          src="/images/hero/hero.jpg"
          alt="LOW-B Coffee"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-black" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6"
      >
        <p className="uppercase tracking-[10px] text-orange-500 mb-6">
          The B Side of Culture
        </p>

        <div className="relative flex justify-center mb-8">
          <div className="absolute w-72 h-72 bg-orange-500/20 rounded-full blur-3xl" />

          <Image
            src="/logo.png"
            alt="LOW-B Logo"
            width={160}
            height={160}
            className="relative z-10"
            priority
          />
        </div>

        <p className="text-white/80 tracking-[4px] uppercase">
          Coffee / Music / Culture
        </p>

        <p className="max-w-2xl text-gray-300 mt-8 text-lg leading-8">
          A bold coffee space where flavor, music, and urban culture meet.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <a
            href="#menu"
            className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-full font-semibold transition"
          >
            Explore Menu
          </a>

          <a
            href="#visit"
            className="border border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-full transition"
          >
            Visit Us
          </a>
        </div>
      </motion.div>
    </section>
  );
}