import { formatRp } from "../utils/helpers";

const payments = ["GoPay", "DANA", "OVO", "ShopeePay", "QRIS"];

export default function CartPage({ cart, setCart, setPage, showToast }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const updateQty = (id, delta) =>
    setCart((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i
      )
    );

  const removeItem = (id) =>
    setCart((prev) => prev.filter((i) => i.id !== id));

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <button
        onClick={() => setPage("menu")}
        className="flex items-center gap-1 font-semibold text-gray-700 hover:text-red-600 transition mb-6"
      >
        ‹ Back
      </button>

      <h2 className="text-2xl font-bold mb-6">Keranjang Belanja</h2>

      {cart.length === 0 ? (
        <div className="text-center text-gray-400 py-20">
          <p className="text-5xl mb-4">🛒</p>
          <p className="mb-6 text-lg">Keranjang kosong</p>
          <button
            onClick={() => setPage("menu")}
            className="px-8 py-3 bg-yellow-400 rounded-full font-bold hover:bg-yellow-500 transition"
          >
            Lihat Menu
          </button>
        </div>
      ) : (
        <>
          {/* Items */}
          <div className="divide-y divide-gray-100">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-4 py-4">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover bg-yellow-300"
                />
                <div className="flex-1">
                  <p className="font-bold text-sm">{item.name}</p>
                  <p className="text-red-600 font-bold text-sm">
                    {formatRp(item.price)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="w-8 h-8 rounded-lg border border-gray-200 bg-gray-50 font-bold hover:bg-gray-100 transition"
                  >
                    −
                  </button>
                  <span className="font-bold w-5 text-center">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="w-8 h-8 rounded-lg border border-gray-200 bg-gray-50 font-bold hover:bg-gray-100 transition"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="ml-1 text-red-500 hover:text-red-700 font-bold text-lg transition"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-8 bg-gray-50 rounded-2xl p-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Subtotal</span>
              <span>{formatRp(total)}</span>
            </div>
            <div className="flex justify-between text-sm mb-3">
              <span className="text-gray-600">Ongkir</span>
              <span className="text-blue-600 font-semibold">Gratis</span>
            </div>
            <hr className="border-gray-200 mb-3" />
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-red-600">{formatRp(total)}</span>
            </div>

            {/* Payment */}
            <p className="font-semibold mt-5 mb-3">Payment</p>
            <div className="flex flex-wrap gap-2 mb-5">
              {payments.map((m) => (
                <span
                  key={m}
                  className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-semibold cursor-pointer hover:border-yellow-400 transition"
                >
                  {m}
                </span>
              ))}
            </div>

            <button
              onClick={() => {
                showToast("Pesanan berhasil! Terima kasih 🎉");
                setCart([]);
                setPage("beranda");
              }}
              className="w-full py-4 bg-green-600 text-white rounded-full font-bold text-base hover:bg-green-700 transition shadow-md"
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}