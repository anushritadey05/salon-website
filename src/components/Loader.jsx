import { motion } from "framer-motion";

function Loader() {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-999">
      
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
        }}
        className="w-20 h-20 rounded-full bg-pink-500"
      />
    </div>
  );
}

export default Loader;