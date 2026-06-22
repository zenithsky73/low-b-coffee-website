import Image from "next/image";
import FadeUp from "./FadeUp";

export default function Story() {
  return (
    <section id="story" className="bg-[#F5F0E8] text-black px-6 py-28">
      <FadeUp>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
            
            <div>
            <p className="uppercase tracking-[8px] text-orange-600 mb-5">
                Our Story
            </p>

            <h2
                className="text-6xl md:text-8xl leading-none mb-8"
                style={{ fontFamily: "var(--font-bebas)" }}
            >
                NOT JUST COFFEE.
                <br />
                A CULTURE SPACE.
            </h2>

            <p className="text-lg text-neutral-700 leading-8 mb-6">
                LOW - B Coffee hadir sebagai ruang bagi para pecinta kopi,
                musik, dan budaya urban. Dengan konsep yang terinspirasi dari
                street culture dan kreativitas komunitas, kami percaya bahwa
                setiap cangkir kopi memiliki cerita yang layak untuk dibagikan.
            </p>

            <p className="text-neutral-600 leading-8">
                Brand story lengkap akan segera hadir. Untuk saat ini, LOW - B
                dibangun sebagai tempat bertemu, berbagi ide, dan menikmati sisi
                lain dari budaya kopi.
            </p>
            </div>

            <div className="relative h-[520px] bg-black rounded-[2rem] overflow-hidden">
                <Image
                    src="/images/story/story.jpg"
                    alt="LOW-B Coffee Interior"
                    fill
                    className="object-cover"
                />
            </div>
        </div>
      </FadeUp>
    </section>
  );
}