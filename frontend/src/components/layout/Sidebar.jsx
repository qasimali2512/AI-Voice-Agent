import {
  LayoutDashboard,
  Mic,
  PhoneCall,
  BarChart3,
  Settings,
  Sparkles,
} from "lucide-react";

import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

const menu = [
  {
    icon: <LayoutDashboard size={20} />,
    title: "Dashboard",
    path: "/",
  },
  {
    icon: <Mic size={20} />,
    title: "Voice Agent",
    path: "/voice",
  },
  {
    icon: <PhoneCall size={20} />,
    title: "Call History",
    path: "/history",
  },
  {
    icon: <BarChart3 size={20} />,
    title: "Analytics",
    path: "/analytics",
  },
  {
    icon: <Settings size={20} />,
    title: "Settings",
    path: "/settings",
  },
];

function Sidebar() {
  const location = useLocation();

  return (
    <motion.aside
      className="sidebar"
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div>
        <div className="logo">
          <div className="logo-icon">
            <Sparkles size={20} />
          </div>

          <h2>VoiceAI</h2>
        </div>

        <div className="menu">
          {menu.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <motion.div
                className={`menu-item ${location.pathname === item.path ? "active" : ""}`}
                whileHover={{
                  x: 8,
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.95,
                }}
              >
                {item.icon}

                <span>{item.title}</span>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </motion.aside>
  );
}

export default Sidebar;
