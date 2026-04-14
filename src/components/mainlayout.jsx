import Navbar from "./Navbar";

const MainLayout = ({ children }) => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <div className="p-4">{children}</div>
    </div>
  );
};

export default MainLayout;