import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sophia Williams",
    text: "Absolutely the best salon experience I've ever had. Luxury at every step.",
  },

  {
    name: "Emma Johnson",
    text: "The atmosphere, service, and styling were simply incredible.",
  },

  {
    name: "Olivia Brown",
    text: "Blush Studio made me feel confident and beautiful again.",
  },
];

function Testimonials() {
  return (
    <section className="py-28 px-6 bg-pink-50 relative overflow-hidden">

      <div className="absolute w-96 h-96 bg-pink-300 opacity-20 blur-3xl top-0 left-0"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold text-center text-pink-500"
        >
          Client Reviews
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
              }}
              whileHover={{
                y: -10,
              }}
              className="bg-white p-8 rounded-3xl shadow-xl"
            >
              <div className="w-16 h-16 rounded-full bg-pink-200 mb-6"></div>

              <p className="text-gray-600 leading-relaxed">
                "{item.text}"
              </p>

              <h3 className="mt-6 text-2xl font-semibold text-pink-500">
                {item.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;