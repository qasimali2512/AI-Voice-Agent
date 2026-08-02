import { motion } from "framer-motion";

function StatsCard({ title, value, color }) {
  return (
    <motion.div
      className="stats-card"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.03,
        y: -5,
      }}
    >
      <p>{title}</p>

      <h2 style={{ color }}>{value}</h2>

      <span>Updated just now</span>
    </motion.div>
  );
}

export default StatsCard;