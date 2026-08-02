import { Bell, Search, Moon, User } from "lucide-react";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="search-box">

        <Search size={18} />

        <input
          type="text"
          placeholder="Search..."
        />

      </div>

      <div className="navbar-right">

        <div className="icon-btn">

          <Bell size={20} />

          <span className="notification-dot"></span>

        </div>

        <div className="icon-btn">

          <Moon size={20} />

        </div>

        <div className="profile">

          <div className="profile-image">

            <User size={18} />

          </div>

          <div>

            <h4>Qasim</h4>

            <p>Online</p>

          </div>

        </div>

      </div>

    </motion.nav>
  );
}

export default Navbar;