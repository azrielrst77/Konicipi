export default function ContactPage() {
  return (
    <div className="max-w-lg mx-auto px-6 py-16 text-center">
      <h2 className="text-red-600 font-black text-4xl mb-2">Hubungi Kami</h2>
      <p className="text-gray-500 mb-8">Kami siap melayani Anda!</p>
      <div className="bg-yellow-50 rounded-2xl px-10 py-8 text-left space-y-3 shadow-sm">
        <p className="text-sm"><span className="font-bold">📍 Alamat:</span> Jl. Taichan No. 1, Semarang, Jawa Tengah</p>
        <p className="text-sm"><span className="font-bold">📞 Telepon:</span> +62 812-3456-7890</p>
        <p className="text-sm"><span className="font-bold">📧 Email:</span> info@konicipi.id</p>
        <p className="text-sm"><span className="font-bold">🕐 Jam Buka:</span> Senin–Minggu, 10:00 – 22:00</p>
      </div>
    </div>
  );
}