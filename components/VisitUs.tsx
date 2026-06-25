import FadeUp from "./FadeUp";

export default function VisitUs() {
  return (
    <section id="visit" className="bg-black text-white px-6 py-28">
      <FadeUp>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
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

            <p className="text-gray-400 leading-8 mb-10 max-w-lg">
              LOW-B Coffee is more than just coffee.
              It's a place where culture, music and community come together.
              Come experience the B-side with us.
            </p>

            <div className="space-y-8">

              <div>
                <p className="text-orange-500 uppercase tracking-[4px] text-sm mb-2">
                  Address
                </p>

                <p className="text-gray-300 leading-7">
                  798W+QF2, Dayu,
                  <br />
                  Sinduharjo, Ngaglik,
                  <br />
                  Sleman, Yogyakarta
                </p>
              </div>

              <div>
                <p className="text-orange-500 uppercase tracking-[4px] text-sm mb-2">
                  Opening Hours
                </p>

                <p className="text-gray-300">
                  Opening Soon
                </p>
              </div>

              <div>
                <p className="text-orange-500 uppercase tracking-[4px] text-sm mb-2">
                  Instagram
                </p>

                <p className="text-gray-300">
                  @lowb.id
                </p>
              </div>

            </div>

            <div className="flex gap-4 mt-12 flex-wrap">

              <a
                href="https://maps.app.goo.gl/MkmFWqNzdj7XdJBn7"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-500 hover:bg-orange-600 transition px-8 py-4 rounded-full font-semibold"
              >
                Open Google Maps
              </a>

              <a
                href="https://instagram.com/lowb.id"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white hover:bg-white hover:text-black transition px-8 py-4 rounded-full font-semibold"
              >
                Follow Instagram
              </a>

            </div>

          </div>

          {/* RIGHT */}
          <div className="overflow-hidden rounded-[2rem] shadow-2xl border border-white/10">

            <iframe
              src="https://www.google.com/maps?q=798W%2BQF2%2C%20Dayu%2C%20Sinduharjo%2C%20Ngaglik%2C%20Sleman&output=embed"
              width="100%"
              height="550"
              loading="lazy"
              style={{ border: 0 }}
            />

          </div>

        </div>
      </FadeUp>
    </section>
  );
}