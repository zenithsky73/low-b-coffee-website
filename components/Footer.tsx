export default function Footer() {
  return (
    <footer className="bg-black text-white px-6 py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h3
              className="text-5xl mb-4"
              style={{ fontFamily: "var(--font-bebas)" }}
            >
              LOW - B COFFEE
            </h3>

            <p className="text-orange-500 tracking-[5px] uppercase text-sm">
              The B Side of Culture
            </p>
          </div>

          <div>
            <p className="text-white font-semibold mb-4">Navigation</p>

            <div className="space-y-3 text-gray-400">
              <p>Story</p>
              <p>Menu</p>
              <p>Vibe</p>
              <p>Gallery</p>
              <p>Visit</p>
            </div>
          </div>

          <div>
            <p className="text-white font-semibold mb-4">Connect</p>

            <div className="space-y-3 text-gray-400">
              <p>Instagram: @lowb.id</p>
              <p>Location: 798W+QF2, Dayu, Sinduharjo, Kec. Ngaglik, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55581</p>
              <p>Open Hours: Coming Soon</p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-gray-500 text-sm">
          <p>© 2026 LOW - B Coffee. All Rights Reserved.</p>
          <p>Built for coffee, music, culture, and community.</p>
        </div>
      </div>
    </footer>
  );
}