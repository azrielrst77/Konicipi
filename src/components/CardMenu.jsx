const CardMenu = ({ nama, harga, gambar }) => {
  return (
    <div className="bg-white rounded-xl shadow p-3">
      <img src={gambar} className="rounded-lg mb-2" />
      <h3 className="font-semibold">{nama}</h3>
      <p className="text-orange-500 font-bold">{harga}</p>
    </div>
  );
};

export default CardMenu;