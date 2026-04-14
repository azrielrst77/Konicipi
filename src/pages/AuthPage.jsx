import { useState } from "react";

export default function AuthPage({ mode, setPage, setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [pass, setPass]   = useState("");
  const isMasuk = mode === "masuk";

  const inputClass =
    "w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400 transition";

  return (
    <div className="max-w-sm mx-auto mt-20 px-8 py-10 border border-gray-100 rounded-3xl shadow-lg">
      <h2 className="text-center font-bold text-2xl mb-7">
        {isMasuk ? "Masuk" : "Daftar"}
      </h2>

      {!isMasuk && (
        <input className={`${inputClass} mb-4`} placeholder="Username" />
      )}

      <input
        className={`${inputClass} mb-4`}
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        className={`${inputClass} mb-6`}
        placeholder="Password"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
      />

      <button
        onClick={() => { setIsLoggedIn(true); setPage("beranda"); }}
        className="w-full py-3 bg-red-600 text-white rounded-full font-bold text-base hover:bg-red-700 transition"
      >
        {isMasuk ? "Masuk" : "Daftar"}
      </button>

      <p className="text-center text-sm text-gray-400 mt-4">
        {isMasuk ? "Belum punya akun? " : "Sudah punya akun? "}
        <span
          className="text-red-600 font-bold cursor-pointer hover:underline"
          onClick={() => setPage(isMasuk ? "daftar" : "masuk")}
        >
          {isMasuk ? "Daftar" : "Masuk"}
        </span>
      </p>
    </div>
  );
}