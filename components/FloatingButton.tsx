export default function FloatingButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="https://www.instagram.com/lowb.id"
        target="_blank"
        className="bg-orange-500 text-white px-5 py-4 rounded-full shadow-lg hover:bg-orange-600 transition font-semibold"
      >
        Instagram
      </a>
    </div>
  );
}