import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="py-28 px-6 bg-pink-50"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1200&auto=format&fit=crop"
            alt="Salon"
            className="
              rounded-3xl
              shadow-2xl
              hover:scale-105
              transition
              duration-700
            "
          />
        </motion.div>

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          {/* HEADING */}
          <h2 className="
            text-5xl
            font-bold
            bg-gradient-to-r
            from-pink-500
            to-rose-400
            bg-clip-text
            text-transparent
          ">
            About Us
          </h2>

          {/* TEXT */}
          <p className="mt-6 text-gray-700 text-lg leading-relaxed">
            At Blush Studio, we believe beauty is confidence.
            Our expert stylists and beauty professionals create
            personalized luxury experiences designed to help you
            look and feel your absolute best.
          </p>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-6 mt-10">

            {/* YEARS */}
            <motion.div
              whileHover={{ y: -8 }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="
                bg-white/60
                backdrop-blur-lg
                p-6
                rounded-2xl
                shadow-lg
                text-center
              "
            >
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="text-4xl font-bold text-pink-500"
              >
                8+
              </motion.h3>

              <p className="text-gray-600 mt-2">
                Years
              </p>
            </motion.div>

            {/* CLIENTS */}
            <motion.div
              whileHover={{ y: -8 }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="
                bg-white/60
                backdrop-blur-lg
                p-6
                rounded-2xl
                shadow-lg
                text-center
              "
            >
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="text-4xl font-bold text-pink-500"
              >
                5000+
              </motion.h3>

              <p className="text-gray-600 mt-2">
                Clients
              </p>
            </motion.div>

            {/* EXPERTS */}
            <motion.div
              whileHover={{ y: -8 }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9 }}
              className="
                bg-white/60
                backdrop-blur-lg
                p-6
                rounded-2xl
                shadow-lg
                text-center
              "
            >
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="text-4xl font-bold text-pink-500"
              >
                15+
              </motion.h3>

              <p className="text-gray-600 mt-2">
                Experts
              </p>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default About;