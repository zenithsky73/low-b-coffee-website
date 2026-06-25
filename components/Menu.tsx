"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FadeUp from "./FadeUp";

const menus = [
  {
    name: "LOW - B Latte",
    category: "Signature Coffee",
    price: "Coming Soon",
    desc: "Smooth espresso with bold urban character.",
    image: "/images/menu/menu-1.jpg",
  },
  {
    name: "Rebel Americano",
    category: "Coffee",
    price: "Coming Soon",
    desc: "Classic black coffee with a strong attitude.",
    image: "/images/menu/menu-2.jpg",
  },
  {
    name: "Funky Chocolate",
    category: "Non Coffee",
    price: "Coming Soon",
    desc: "Rich chocolate drink with a playful finish.",
    image: "/images/menu/menu-3.jpg",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="bg-black text-white px-6 py-28">
      <FadeUp>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <p className="uppercase tracking-[8px] text-orange-500 mb-5">
                Our Signatures
              </p>

              <h2
                className="text-6xl md:text-8xl leading-none"
                style={{ fontFamily: "var(--font-bebas)" }}
              >
                BOLD FLAVORS.
                <br />
                STREET SOUL.
              </h2>
            </div>

            <p className="max-w-md text-gray-400 leading-7">
              From classic coffee to signature drinks, LOW - B serves flavors
              crafted for people who enjoy taste, rhythm, and culture.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {menus.map((menu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group border border-white/10 rounded-[2rem] overflow-hidden bg-white/5 hover:bg-white/10 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-500/10"
              >
                <div className="relative h-72 overflow-hidden bg-neutral-900">
                  <Image
                    src={menu.image}
                    alt={menu.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-110 group-hover:brightness-75"
                  />
                </div>

                <div className="p-7">
                  <p className="text-orange-500 uppercase tracking-[4px] text-sm mb-3">
                    {menu.category}
                  </p>

                  <h3 className="text-3xl font-bold mb-3">{menu.name}</h3>

                  <p className="text-gray-400 leading-7 mb-6">{menu.desc}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-white font-semibold">
                      {menu.price}
                    </span>

                    <span className="text-orange-500 group-hover:translate-x-1 transition">
                      →
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-14">
          <a
            href="https://instagram.com/lowb.id"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition duration-300"
          >
            Discover Our Signature
            <span>→</span>
          </a>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}