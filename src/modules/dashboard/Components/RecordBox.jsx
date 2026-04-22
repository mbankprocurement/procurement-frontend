import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export function RecordBox({ type, handler, status, count, url, label, cn }) {
  const navigate = useNavigate();
  const isActive = status === type;

  return (
    <motion.div className="flex flex-col items-center">
      <motion.p
        whileTap={{ scale: 0.95 }}
        onClick={() => handler(type)}
        className={`hover:text-primary m-0 cursor-pointer text-5xl ${isActive ? "text-primary" : ""} ${cn || ""}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {count || 0}
      </motion.p>
      <motion.span
        className="hover:text-primary mt-4 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => url && navigate(url)}
      >
        {label}
      </motion.span>
    </motion.div>
  );
}
