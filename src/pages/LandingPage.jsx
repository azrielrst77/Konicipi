export default function LandingPage({ setPage }) {
  return (
    <div className="min-h-screen bg-yellow-50 flex flex-col items-center justify-center">
      <h1 className="font-black text-7xl text-red-600 tracking-widest">
        KONICIPI
      </h1>
      <p className="font-['cursive'] text-3xl text-gray-800 mt-1">
        Sate Taichan Semarang
      </p>
      <button
        onClick={() => setPage("beranda")}
        className="mt-8 px-10 py-4 bg-yellow-400 rounded-full font-bold text-base hover:bg-yellow-500 transition shadow-md"
      >
        Mulai Memesan
      </button>
    </div>
  );
}