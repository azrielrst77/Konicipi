import { useState } from "react";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import BerandaPage from "./pages/BerandaPage";
import MenuPage from "./pages/MenuPage";
import DetailPage from "./pages/DetailPage";
import CartPage from "./pages/CartPage";
import ProfilePage from "./pages/ProfilePage";
import AuthPage from "./pages/AuthPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  const [page, setPage] = useState("landing");
  const [selectedItem, setSelectedItem] = useState(null);
  const [cart, setCart] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  const addToCart = (item, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing)
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + qty } : i
        );
      return [...prev, { ...item, qty }];
    });
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const showNav = page !== "landing";

  return (
    <div className="font-sans min-h-screen bg-white">
      {showNav && (
        <Navbar
          page={page}
          setPage={setPage}
          isLoggedIn={isLoggedIn}
          cartCount={cartCount}
        />
      )}

      {page === "landing" && <LandingPage setPage={setPage} />}
      {page === "beranda" && <BerandaPage setPage={setPage} />}
      {page === "menu" && (
        <MenuPage
          setPage={setPage}
          setSelectedItem={setSelectedItem}
        />
      )}
      {page === "detail" && (
        <DetailPage
          item={selectedItem}
          setPage={setPage}
          addToCart={addToCart}
          showToast={showToast}
        />
      )}
      {page === "cart" && (
        <CartPage
          cart={cart}
          setCart={setCart}
          setPage={setPage}
          showToast={showToast}
        />
      )}
      {page === "profile" && (
        <ProfilePage setPage={setPage} setIsLoggedIn={setIsLoggedIn} />
      )}
      {page === "masuk" && (
        <AuthPage
          mode="masuk"
          setPage={setPage}
          setIsLoggedIn={setIsLoggedIn}
        />
      )}
      {page === "daftar" && (
        <AuthPage
          mode="daftar"
          setPage={setPage}
          setIsLoggedIn={setIsLoggedIn}
        />
      )}
      {page === "contact" && <ContactPage />}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-gray-800 text-white px-5 py-3 rounded-xl font-semibold text-sm z-50 animate-bounce shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}