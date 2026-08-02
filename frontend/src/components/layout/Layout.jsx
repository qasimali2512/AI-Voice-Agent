import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import FuturisticBackground from "../animations/FuturisticBackground";

function Layout({ children }) {
  return (
    <div className="app">
      <FuturisticBackground />

      <Sidebar />

      <div className="main">
        <Navbar />

        <div className="page-content">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Layout;
