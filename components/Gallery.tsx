import Image from "next/image";
import FadeUp from "./FadeUp";

const galleryItems = [
  {
    title: "Coffee Bar",
    image: "/images/gallery/gallery-1.jpg",
  },
  {
    title: "Urban Corner",
    image: "/images/gallery/gallery-2.jpg",
  },
  {
    title: "Signature Cup",
    image: "/images/gallery/gallery-3.jpg",
  },
  {
    title: "Music Vibe",
    image: "/images/gallery/gallery-4.jpg",
  },
  {
    title: "Community Spot",
    image: "/images/gallery/gallery-5.jpg",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-[#F5F0E8] text-black px-6 py-28">
      <FadeUp>
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
                <p className="uppercase tracking-[8px] text-orange-600 mb-5">
                The Vibe
                </p>

                <h2
                className="text-6xl md:text-8xl leading-none"
                style={{ fontFamily: "var(--font-bebas)" }}
                >
                FEEL THE
                <br />
                LOW - B ENERGY.
                </h2>
            </div>

            <p className="max-w-md text-neutral-700 leading-7">
                A visual glimpse of LOW - B Coffee — from bold drinks,
                urban corners, creative moments, and the culture we build.
            </p>
            </div>

            <div className="grid md:grid-cols-4 gap-5">
            {galleryItems.map((item, index) => (
                <div
                key={index}
                className={`
                    group relative overflow-hidden rounded-[2rem] bg-black
                    ${index === 0 ? "md:col-span-2 md:row-span-2 h-[520px]" : "h-[250px]"}
                `}
                >
                <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-110 group-hover:brightness-75"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition duration-500" />

                <div className="absolute bottom-6 left-6 text-white">
                    <p className="text-orange-500 text-sm tracking-[4px] uppercase">
                    LOW - B
                    </p>
                    <h3 className="text-2xl font-bold mt-2">{item.title}</h3>
                </div>
                </div>
            ))}
            </div>

            <div className="text-center mt-14">
            <a
                href="https://www.instagram.com/lowb.id"
                target="_blank"
                className="inline-block bg-black text-white px-8 py-4 rounded-full hover:bg-orange-600 transition"
            >
                See More on Instagram
            </a>
            </div>
        </div>
      </FadeUp>
    </section>
  );
}