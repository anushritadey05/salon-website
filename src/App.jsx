import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";

import ParticlesBackground from "./components/ParticlesBackground";
import CustomCursor from "./components/CustomCursor";

import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import About from "./sections/About";
import Gallery from "./sections/Gallery";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

import Loader from "./components/Loader";

function App() {

  // DARK MODE
  const [darkMode, setDarkMode] = useState(false);

  // SCROLL PROGRESS
  const { scrollYProgress } = useScroll();

  // LOADING SCREEN
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);

  }, []);

  // SHOW LOADER FIRST
  if (loading) {
    return <Loader />;
  }

  return (

    <div
      className={
        darkMode
          ? "dark bg-black text-white"
          : "bg-white text-black"
      }
    >

      {/* PARTICLES BACKGROUND */}
      <ParticlesBackground />

      {/* CUSTOM CURSOR */}
      <CustomCursor />

      {/* SCROLL PROGRESS BAR */}
      <motion.div
        style={{
          scaleX: scrollYProgress,
          transformOrigin: "left",
        }}
        className="
          fixed
          top-0
          left-0
          right-0
          h-1
          bg-pink-500
          z-[9999]
        "
      />

      {/* DARK MODE BUTTON */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="
          fixed
          top-5
          right-5
          z-[9999]
          px-5
          py-3
          rounded-full
          bg-gradient-to-r
          from-pink-500
          to-rose-400
          text-white
          shadow-lg
          hover:scale-105
          hover:shadow-[0_0_25px_rgba(255,105,180,0.6)]
          transition
          duration-300
        "
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      {/* WEBSITE CONTENT */}
      <Navbar />

      <Hero />

      <Services />

      <About />

      <Gallery />

      <Testimonials />

      <Contact />

      <Footer />

    </div>
  );
}

export default App;