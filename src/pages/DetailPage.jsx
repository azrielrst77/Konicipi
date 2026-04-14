import { useState } from "react";
import { formatRp } from "../utils/helpers";

export default function DetailPage({ item, setPage, addToCart, showToast }) {
  const [qty, setQty]   = useState(1);
  const [temp, setTemp] = useState("hot");

  if (!item) return null;
  const isMinuman = item.id >= 10;

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Back */}
      <button
        onClick={() => setPage("menu")}
        className="flex items-center gap-1 font-semibold text-gray-700 hover:text-red-600 transition mb-6"
      >
        ‹ Back
      </button>

      <div className="grid grid-cols-2 gap-12">
        {/* Left */}
        <div>
          <h1 className="font-black text-3xl mb-4">{item.name}</h1>
          <img
            src={item.img}
            alt={item.name}
            className="w-full rounded-2xl object-cover max-h-72"
          />
          <h3 className="font-bold text-lg mt-5 mb-2">Deskripsi</h3>
          <p className="text-gray-500 leading-relaxed text-sm">
            Menu andalan Konicipi yang dibuat dengan bumbu taichan khas
            Semarang. Disajikan segar dengan cita rasa pedas manis yang
            autentik dan menggugah selera.
          </p>
        </div>

        {/* Right */}
        <div className="pt-2">
          {/* Category tags */}
          <div className="flex gap-2 mb-5">
            <span className="px-4 py-1.5 bg-gray-200 rounded-lg text-xs font-medium">
              Sate Taichan
            </span>
            {isMinuman && (
              <span className="px-4 py-1.5 bg-gray-200 rounded-lg text-xs font-medium">
                Minuman
              </span>
            )}
          </div>

          {/* Price */}
          <p className="font-black text-3xl">{formatRp(item.price)}</p>
          <p className="text-gray-400 text-sm mb-5">per porsi</p>

          {/* Qty */}
          <div className="flex items-center gap-5 mb-5">
            <button
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="w-9 h-9 rounded-lg border border-gray-300 bg-gray-100 font-bold text-xl hover:bg-gray-200 transition"
            >
              −
            </button>
            <span className="font-bold text-xl w-6 text-center">{qty}</span>
            <button
              onClick={() => setQty(qty + 1)}
              className="w-9 h-9 rounded-lg border border-gray-300 bg-gray-100 font-bold text-xl hover:bg-gray-200 transition"
            >
              +
            </button>
          </div>

          {/* Hot / Ice */}
          {isMinuman && (
            <div className="flex gap-3 mb-6">
              <button
                onClick={() => setTemp("hot")}
                className={`flex-1 py-2.5 rounded-full border-2 border-red-600 font-semibold transition ${
                  temp === "hot"
                    ? "bg-red-600 text-white"
                    : "bg-white text-red-600 hover:bg-red-50"
                }`}
              >
                Hot
              </button>
              <button
                onClick={() => setTemp("ice")}
                className={`flex-1 py-2.5 rounded-full border-2 border-red-600 font-semibold transition ${
                  temp === "ice"
                    ? "bg-red-600 text-white"
                    : "bg-white text-red-600 hover:bg-red-50"
                }`}
              >
                Ice
              </button>
            </div>
          )}

          {/* Action Buttons */}
          <div className={`flex gap-3 ${!isMinuman ? "mt-6" : ""}`}>
            <button
              onClick={() => {
                addToCart(item, qty);
                showToast("Pesanan dibuat!");
                setPage("cart");
              }}
              className="flex-1 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition flex items-center justify-center gap-2"
            >
              🔗 Buy Now
            </button>
            <button
              onClick={() => {
                addToCart(item, qty);
                showToast(`${item.name} ditambahkan ke keranjang!`);
              }}
              className="flex-1 py-3 bg-yellow-400 rounded-xl font-bold hover:bg-yellow-500 transition flex items-center justify-center gap-2"
            >
              🛒 Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}