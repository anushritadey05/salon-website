import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function CustomCursor() {

  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {

    const mouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", mouseMove);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
    };

  }, []);

  return (

    <motion.div
      animate={{
        x: mousePosition.x - 15,
        y: mousePosition.y - 15,
      }}

      transition={{
        type: "spring",
        stiffness: 500,
        damping: 28,
      }}

      className="
        fixed
        top-0
        left-0
        w-8
        h-8
        rounded-full
        pointer-events-none
        z-[9999]
        bg-pink-400/40
        backdrop-blur-md
        border
        border-pink-300
        shadow-[0_0_25px_rgba(255,105,180,0.7)]
      "
    />
  );
}

export default CustomCursor;