import { useState } from "react";

export default function BerandaPage({ setPage }) {
  const [fading, setFading] = useState(false);

  const handleLihatMenu = () => {
    setFading(true);
    setTimeout(() => {
      setPage("menu");
      setFading(false);
    }, 500);
  };

  return (
    <div
      className={`bg-white transition-opacity duration-500 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Section 1 - Hero */}
      <div className="relative h-[85vh] overflow-hidden flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1529563021893-cc83c992d75d?w=1400&q=80"
          alt="sate"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative bg-white/75 backdrop-blur-sm rounded-3xl px-20 py-16 text-center max-w-2xl mx-4 shadow-xl">
          <h1 className="font-black text-4xl text-red-900 mb-3">
            Selamat Datang di Konicipi
          </h1>
          <p className="text-lg text-gray-600 mb-7">
            Nikmati sate taichan favoritmu sekarang juga
          </p>
          <button
            onClick={handleLihatMenu}
            className="inline-flex items-center gap-2 px-9 py-4 bg-yellow-400 rounded-full font-bold text-base hover:bg-yellow-500 transition shadow-md"
          >
            🍽 Lihat Menu
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 flex flex-col items-center text-white animate-bounce">
          <span className="text-sm mb-1">Scroll ke bawah</span>
          <span className="text-xl">↓</span>
        </div>
      </div>

      {/* Section 2 - Tentang Kami */}
      <div className="flex flex-col items-center px-8 py-20 bg-white">
        <h2 className="font-black text-4xl text-red-600 tracking-wide mb-12">
          Tentang Kami
        </h2>

        {/* Foto Karyawan + Deskripsi */}
        <div className="flex flex-col md:flex-row items-center gap-10 max-w-5xl w-full mb-16">
          <div className="flex-shrink-0">
            <img
              src="/src/assets/Screenshot 2026-04-13 202007.png"
              alt="Karyawan Konicipi"
              className="w-80 h-80 rounded-2xl shadow-lg object-cover"
            />
          </div>
          <div className="flex-1">
            <p className="text-gray-700 text-xl leading-relaxed">
              Konicipi merupakan tempat makan sate taichan yang menjadi favorit
              banyak orang. Disini kamu bisa menikmati sate taichan dengan
              tekstur daging ayam yang juicy dan sambal pedas yang khas atau
              kecap seperti sate biasa. Sate taichan di Konicipi terkenal karena
              rasa gurih, pedas dan harga yang terjangkau, sehingga cocok untuk
              kamu yang ingin makan enak tanpa kantong bolong.
            </p>
          </div>
        </div>

        {/* Foto Tempat */}
        <div className="flex flex-col md:flex-row gap-6 max-w-5xl w-full mb-16">
          <div className="flex-1">
            <img
              src="/src/assets/Screenshot 2026-04-13 202030.png"
              alt="Suasana Dapur Konicipi"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>
          <div className="flex-1">
            <img
              src="/src/assets/Screenshot 2026-04-13 202021.png"
              alt="Suasana Makan Konicipi"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-col md:flex-row gap-20 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-24 bg-red-700 rounded-full flex items-center justify-center">
              <span className="text-white text-4xl">🍽</span>
            </div>
            <p className="font-black text-5xl text-red-700">30+</p>
            <p className="text-gray-500 text-lg">Menu tersedia</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-24 bg-red-700 rounded-full flex items-center justify-center">
              <span className="text-white text-4xl">👥</span>
            </div>
            <p className="font-black text-5xl text-red-700">1000+</p>
            <p className="text-gray-500 text-lg">Pelanggan puas</p>
          </div>
        </div>
      </div>
    </div>
  );
}