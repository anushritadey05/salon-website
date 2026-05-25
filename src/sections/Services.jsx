import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

import {
  FaSpa,
  FaCut,
  FaPaintBrush,
  FaMagic,
} from "react-icons/fa";

const services = [
  {
    icon: <FaCut />,
    title: "Hair Styling",
    desc: "Luxury cuts, coloring, and styling tailored to your beauty.",
  },

  {
    icon: <FaSpa />,
    title: "Spa Therapy",
    desc: "Relaxing and rejuvenating treatments for complete wellness.",
  },

  {
    icon: <FaPaintBrush />,
    title: "Nail Art",
    desc: "Elegant nail designs with premium products and care.",
  },

  {
    icon: <FaMagic />,
    title: "Bridal Makeup",
    desc: "Professional bridal looks crafted for your special day.",
  },
];

function Services() {
  return (
    <section
      id="services"
      className="py-28 px-6 bg-white relative overflow-hidden"
    >

      {/* BACKGROUND GLOW */}
      <div className="
        absolute
        top-0
        left-0
        w-96
        h-96
        bg-pink-300
        opacity-20
        blur-3xl
      "></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="
            text-5xl
            font-bold
            text-center
            bg-gradient-to-r
            from-pink-500
            to-rose-400
            bg-clip-text
            text-transparent
          "
        >
          Our Services
        </motion.h2>

        <p className="text-center text-gray-600 mt-4 text-lg">
          Experience premium beauty treatments with elegance.
        </p>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {services.map((service, index) => (
            <Tilt
              key={index}
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              glareEnable={true}
              glareMaxOpacity={0.2}
              scale={1.02}
              transitionSpeed={2000}
            >

              <motion.div
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.2,
                }}

                whileHover={{
                  y: -10,
                }}

                className="
                  bg-white/60
                  backdrop-blur-xl
                  border
                  border-pink-100
                  rounded-3xl
                  p-8
                  shadow-xl
                  hover:shadow-pink-200
                  transition
                  duration-500
                  h-full
                "
              >

                {/* ICON */}
                <motion.div
                  whileHover={{
                    rotate: 10,
                    scale: 1.2,
                  }}
                  className="
                    text-5xl
                    text-pink-500
                    mb-6
                  "
                >
                  {service.icon}
                </motion.div>

                {/* TITLE */}
                <h3 className="
                  text-2xl
                  font-semibold
                  mb-4
                  text-gray-800
                ">
                  {service.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="
                  text-gray-600
                  leading-relaxed
                ">
                  {service.desc}
                </p>

                {/* BUTTON */}
                <button className="
                  mt-6
                  px-5
                  py-3
                  rounded-full
                  bg-gradient-to-r
                  from-pink-500
                  to-rose-400
                  text-white
                  hover:scale-105
                  transition
                  duration-300
                ">
                  Explore
                </button>

              </motion.div>

            </Tilt>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Services;