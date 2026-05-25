import { motion } from "framer-motion";
import salonVideo from "../assets/salon-video.mp4";

function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen overflow-hidden flex items-center justify-center"
    >

      {/* VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute w-full h-full object-cover"
      >
        <source src={salonVideo} type="video/mp4" />
      </video>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* PINK GLOW */}
      <div className="absolute inset-0 bg-pink-500/10"></div>

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          y: [0, -10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="relative z-10 text-center px-4"
      >
        <h1 className="text-6xl md:text-8xl font-bold leading-tight text-white">
          Luxury Beauty <br />

          <span className="
            bg-linear-to-r
            from-pink-400
            to-rose-300
            bg-clip-text
            text-transparent
          ">
            Experience
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-2xl text-pink-100">
          Premium salon services with elegance & style
        </p>

        <button className="
          mt-8
          px-8
          py-4
          rounded-full
          bg-pink-500
          text-white
          text-lg
          hover:scale-105
          hover:shadow-[0_0_40px_rgba(255,79,163,0.8)]
          transition
          duration-300
        ">
          Book Appointment
        </button>
      </motion.div>

    </section>
  );
}

export default Hero;