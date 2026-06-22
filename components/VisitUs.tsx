import FadeUp from "./FadeUp";

export default function VisitUs() {
  return (
    <section id="visit" className="bg-black text-white px-6 py-28">
      <FadeUp>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
            <div>
            <p className="uppercase tracking-[8px] text-orange-500 mb-5">
                Visit Us
            </p>

            <h2
                className="text-6xl md:text-8xl leading-none mb-8"
                style={{ fontFamily: "var(--font-bebas)" }}
            >
                COME FEEL
                <br />
                THE VIBE.
            </h2>

            <div className="space-y-6 text-gray-300">
                <div>
                <p className="text-orange-500 uppercase tracking-[4px] text-sm">
                    Location
                </p>
                <p className="text-xl mt-2">Coming Soon</p>
                </div>

                <div>
                <p className="text-orange-500 uppercase tracking-[4px] text-sm">
                    Open Hours
                </p>
                <p className="text-xl mt-2">Coming Soon</p>
                </div>

                <div>
                <p className="text-orange-500 uppercase tracking-[4px] text-sm">
                    Instagram
                </p>
                <p className="text-xl mt-2">@lowb.id</p>
                </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-10">
                <a
                href="https://www.instagram.com/lowb.id"
                target="_blank"
                className="bg-orange-500 hover:bg-orange-600 transition px-8 py-4 rounded-full font-semibold"
                >
                Open Instagram
                </a>

                <button className="border border-white px-8 py-4 rounded-full opacity-60 cursor-not-allowed">
                Maps Coming Soon
                </button>
            </div>
            </div>

            <div className="h-[520px] rounded-[2rem] bg-[#F5F0E8] text-black flex items-center justify-center text-center px-8">
            <div>
                <p className="uppercase tracking-[8px] text-orange-600 mb-4">
                LOW - B
                </p>

                <h3
                className="text-6xl mb-4"
                style={{ fontFamily: "var(--font-bebas)" }}
                >
                LOCATION
                <br />
                COMING SOON
                </h3>

                <p className="text-neutral-600">
                Our spot is being prepared. Stay connected through Instagram.
                </p>
            </div>
            </div>
        </div>
      </FadeUp>
    </section>
  );
}