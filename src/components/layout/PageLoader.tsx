import { motion } from "framer-motion";
import FocusMark from "../ui/FocusMark";

export default function PageLoader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-paper"
    >
      <div className="flex flex-col items-center gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
        >
          <FocusMark size={56} />
        </motion.div>
        <span className="eyebrow">Bringing things into focus</span>
      </div>
    </motion.div>
  );
}
