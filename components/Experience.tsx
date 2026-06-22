import FadeUp from "./FadeUp";
const experiences = [
  {
    title: "Coffee",
    desc: "Bold flavors crafted to match every mood, from slow mornings to late-night talks.",
  },
  {
    title: "Music",
    desc: "Inspired by rhythm, beats, and the energy of urban creative culture.",
  },
  {
    title: "Culture",
    desc: "A space where stories, ideas, and lifestyle meet in one atmosphere.",
  },
  {
    title: "Community",
    desc: "Built for conversations, collaborations, and meaningful moments.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-[#F5F0E8] text-black px-6 py-28">
      <FadeUp>
        <div className="max-w-7xl mx-auto">
            <div className="mb-14">
            <p className="uppercase tracking-[8px] text-orange-600 mb-5">
                The Experience
            </p>

            <h2
                className="text-6xl md:text-8xl leading-none"
                style={{ fontFamily: "var(--font-bebas)" }}
            >
                COFFEE. MUSIC.
                <br />
                CULTURE. COMMUNITY.
            </h2>
            </div>

            <div className="grid md:grid-cols-4 gap-5">
            {experiences.map((item, index) => (
                <div
                key={index}
                className="min-h-72 border border-black/10 rounded-[2rem] p-7 hover:bg-black hover:text-white transition"
                >
                <p className="text-orange-600 mb-8 text-sm tracking-[5px]">
                    0{index + 1}
                </p>

                <h3
                    className="text-5xl mb-5"
                    style={{ fontFamily: "var(--font-bebas)" }}
                >
                    {item.title}
                </h3>

                <p className="leading-7 opacity-80">{item.desc}</p>
                </div>
            ))}
            </div>
        </div>
      </FadeUp>
    </section>
  );
}