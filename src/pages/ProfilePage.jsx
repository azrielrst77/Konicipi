const orders = [
  { items: "Sate 5 (2), Es Teh (1)",       status: "Menunggu", color: "text-gray-400",  italic: true  },
  { items: "Sate 10 (2), Yakult Lemon (1)", status: "Selesai",  color: "text-green-600", italic: false },
];

export default function ProfilePage({ setPage, setIsLoggedIn }) {
  return (
    <div className="max-w-xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => setPage("beranda")}
          className="font-semibold text-gray-700 hover:text-red-600 transition"
        >
          ‹ Back
        </button>
        <h2 className="font-bold text-xl">Profile</h2>
        <span />
      </div>

      {/* User Info */}
      <div className="flex gap-8 mb-10">
        <div className="w-36 h-36 bg-gray-200 rounded-xl flex-shrink-0" />
        <div className="space-y-4">
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Username</p>
            <p className="font-bold text-lg flex items-center gap-2">
              Lorem Ipsum <span className="cursor-pointer text-base">✏️</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Email</p>
            <p className="text-gray-400 text-base">lorem@mail.com</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Password</p>
            <p className="font-bold text-base flex items-center gap-2">
              ●●●●●
              <span className="cursor-pointer">👁</span>
              <span className="cursor-pointer">✏️</span>
            </p>
          </div>
        </div>
      </div>

      {/* Order History */}
      <h3 className="font-bold text-lg border-b-4 border-gray-900 pb-2 mb-4">
        Riwayat Pesanan
      </h3>
      <div className="space-y-3">
        {orders.map((o, i) => (
          <div
            key={i}
            className="bg-yellow-50 rounded-xl px-5 py-4 flex justify-between items-center"
          >
            <p className="text-sm text-gray-600">{o.items}</p>
            <p className={`font-semibold text-sm ${o.color} ${o.italic ? "italic" : ""}`}>
              {o.status}
            </p>
          </div>
        ))}
      </div>

      <button
        onClick={() => { setIsLoggedIn(false); setPage("beranda"); }}
        className="mt-8 px-6 py-2.5 bg-red-600 text-white rounded-full font-bold hover:bg-red-700 transition"
      >
        Keluar
      </button>
    </div>
  );
}