"use client";

import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Story", href: "#story" },
    { name: "Menu", href: "#menu" },
    { name: "Vibe", href: "#experience" },
    { name: "Gallery", href: "#gallery" },
    { name: "Visit", href: "#visit" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#" className="flex items-center gap-4">
          <Image
            src="/logo.png"
            alt="LOW-B Logo"
            width={36}
            height={36}
            className="object-contain"
          />
          <span className="text-xl font-bold tracking-[7px] text-white">
            LOW - B
          </span>
        </a>

        <div className="hidden md:flex items-center gap-9 text-sm text-white/80">
          {menuItems.map((item) => (
            <a key={item.name} href={item.href} className="hover:text-orange-500 transition">
              {item.name}
            </a>
          ))}
        </div>

        <a
          href="https://www.instagram.com/lowb.id"
          target="_blank"
          className="hidden md:inline-block bg-white text-black px-5 py-3 rounded-full text-sm font-semibold hover:bg-orange-500 hover:text-white transition"
        >
          Follow Us
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-3xl"
        >
          {open ? "×" : "☰"}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-black border-t border-white/10 px-6 py-8">
          <div className="flex flex-col gap-6 text-white text-3xl">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ fontFamily: "var(--font-bebas)" }}
              >
                {item.name}
              </a>
            ))}
          </div>

          <a
            href="https://www.instagram.com/lowb.id"
            target="_blank"
            className="inline-block mt-8 bg-orange-500 text-white px-6 py-3 rounded-full font-semibold"
          >
            Follow Us
          </a>
        </div>
      )}
    </nav>
  );
}