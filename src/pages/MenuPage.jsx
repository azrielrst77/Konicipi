import { useState } from "react";
import { makananData, minumanData } from "../data/menuData";
import { formatRp, Stars } from "../utils/helpers";

function MenuCard({ item, onDetail }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer">
      <img
        src={item.img}
        alt={item.name}
        className="w-full h-40 object-cover bg-yellow-400"
      />
      <div className="p-4">
        <p className="font-bold text-sm mb-1">{item.name}</p>
        <Stars />
        <p className="text-red-600 font-bold text-sm mt-1 mb-3">
          {formatRp(item.price)}
        </p>
        <button
          onClick={() => onDetail(item)}
          className="w-full py-2 bg-yellow-400 rounded-full text-sm font-semibold hover:bg-yellow-500 transition"
        >
          Lihat Detail
        </button>
      </div>
    </div>
  );
}

function MenuSection({ title, items, onDetail }) {
  return (
    <div className="mb-10">
      <h2 className="text-center font-black text-2xl text-red-800 tracking-widest mt-8 mb-1">
        {title}
      </h2>
      <div className="w-16 h-0.5 bg-gray-800 mx-auto mb-6" />
      <div className="grid grid-cols-3 gap-5">
        {items.map((item) => (
          <MenuCard key={item.id} item={item} onDetail={onDetail} />
        ))}
      </div>
    </div>
  );
}

export default function MenuPage({ setPage, setSelectedItem }) {
  const [tab, setTab]       = useState("makanan");
  const [search, setSearch] = useState("");

  const filter = (items) =>
    items.filter((i) =>
      i.name.toLowerCase().includes(search.toLowerCase())
    );

  const goDetail = (item) => {
    setSelectedItem(item);
    setPage("detail");
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Tabs + Search */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <button
          onClick={() => setTab("makanan")}
          className={`px-7 py-2.5 rounded-full font-bold text-sm transition ${
            tab === "makanan"
              ? "bg-yellow-400 border-0"
              : "bg-white border-2 border-gray-300 hover:border-yellow-400"
          }`}
        >
          Makanan
        </button>
        <button
          onClick={() => setTab("minuman")}
          className={`px-7 py-2.5 rounded-full font-bold text-sm transition ${
            tab === "minuman"
              ? "bg-yellow-400 border-0"
              : "bg-white border-2 border-gray-300 hover:border-yellow-400"
          }`}
        >
          Minuman
        </button>
        <div className="flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2 bg-white ml-auto w-72 shadow-sm">
          <span className="text-gray-400">🔍</span>
          <input
            className="outline-none text-sm flex-1 bg-transparent"
            placeholder="Cari menu yang kamu suka"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Content */}
      {tab === "makanan" ? (
        <>
          <MenuSection title="PAKET"     items={filter(makananData.paket)}    onDetail={goDetail} />
          <MenuSection title="ALA CARTE" items={filter(makananData.alacarte)} onDetail={goDetail} />
        </>
      ) : (
        <>
          <MenuSection title="BIASA"         items={filter(minumanData.biasa)}  onDetail={goDetail} />
          <MenuSection title="YAKULT SERIES" items={filter(minumanData.yakult)} onDetail={goDetail} />
          <MenuSection title="SQUASH SERIES" items={filter(minumanData.squash)} onDetail={goDetail} />
        </>
      )}
    </div>
  );
}