export default function Navbar({ page, setPage, isLoggedIn, cartCount }) {
  const linkClass = (p) =>
    `cursor-pointer text-sm font-medium pb-1 transition-all ${
      page === p
        ? "text-black font-bold border-b-2 border-yellow-400"
        : "text-yellow-700 hover:text-yellow-500"
    }`;

  return (
    <nav className="flex items-center justify-between px-10 py-3 border-b border-gray-100 bg-white sticky top-0 z-50 shadow-sm">
      {/* Logo */}
      <div
        className="flex flex-col cursor-pointer"
        onClick={() => setPage("beranda")}
      >
        <span className="font-black text-2xl text-red-600 tracking-widest leading-none">
          KONICIPI
        </span>
        <span className="font-['cursive'] text-xs text-gray-600">
          Sate Taichan Semarang
        </span>
      </div>

      {/* Links */}
      <div className="flex gap-8">
        {["beranda", "menu", "contact"].map((p) => (
          <span key={p} className={linkClass(p)} onClick={() => setPage(p)}>
            {p.charAt(0).toUpperCase() + p.slice(1)}
          </span>
        ))}
      </div>

      {/* Auth / User */}
      <div className="flex items-center gap-3">
        {isLoggedIn ? (
          <>
            <span
              className="cursor-pointer font-semibold text-lg relative"
              onClick={() => setPage("cart")}
            >
              🛒
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </span>
            <div
              className="w-9 h-9 rounded-full border-2 border-gray-300 cursor-pointer flex items-center justify-center text-base hover:border-red-400 transition"
              onClick={() => setPage("profile")}
            >
              👤
            </div>
          </>
        ) : (
          <>
            <button
              onClick={() => setPage("masuk")}
              className="flex items-center gap-1 px-4 py-2 border-2 border-red-600 rounded-full text-red-600 font-semibold text-sm hover:bg-red-50 transition"
            >
              ⬆ Masuk
            </button>
            <button
              onClick={() => setPage("daftar")}
              className="flex items-center gap-1 px-4 py-2 bg-red-600 border-2 border-red-600 rounded-full text-white font-semibold text-sm hover:bg-red-700 transition"
            >
              👤 Daftar
            </button>
          </>
        )}
      </div>
    </nav>
  );
}