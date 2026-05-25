import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 w-full z-50 bg-white/30 backdrop-blur-lg shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <h1 className="text-3xl font-bold text-pink-500">
          Blush Studio
        </h1>

        <div className="hidden md:flex gap-8 text-lg">
          <a href="#home" className="hover:text-pink-500 transition">
            Home
          </a>

          <a href="#services" className="hover:text-pink-500 transition">
            Services
          </a>

          <a href="#about" className="hover:text-pink-500 transition">
            About
          </a>

          <a href="#contact" className="hover:text-pink-500 transition">
            Contact
          </a>
        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;