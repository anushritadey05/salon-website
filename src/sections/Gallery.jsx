import { motion } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
  
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",
];

function Gallery() {
  return (
    <section className="py-28 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold text-center text-pink-500"
        >
          Beauty Gallery
        </motion.h2>

        <p className="text-center text-gray-600 mt-4 text-lg">
          Discover elegance, beauty, and transformation.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-16">

          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
              }}
              whileHover={{
                scale: 1.03,
              }}
              className="overflow-hidden rounded-3xl shadow-xl group"
            >
              <img
                src={img}
                alt="Salon"
                className="w-full h-[450px] object-cover group-hover:scale-110 transition duration-700"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;