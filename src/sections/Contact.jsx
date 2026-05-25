import { motion } from "framer-motion";
import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="py-28 px-6 bg-white"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold text-pink-500">
            Book Your Appointment
          </h2>

          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            Experience premium beauty and wellness services with our
            expert stylists and beauty professionals.
          </p>

          <div className="mt-10 space-y-6">

            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-pink-500 text-2xl" />

              <span className="text-lg">
                +91 98765 43210
              </span>
            </div>

            <div className="flex items-center gap-4">
              <FaWhatsapp className="text-pink-500 text-2xl" />

              <span className="text-lg">
                WhatsApp Booking Available
              </span>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-pink-500 text-2xl" />

              <span className="text-lg">
                Park Street, Kolkata
              </span>
            </div>

          </div>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            className="inline-block mt-10 px-8 py-4 rounded-full bg-pink-500 text-white text-lg hover:scale-105 hover:shadow-[0_0_30px_rgba(255,79,163,0.6)] transition duration-300"
          >
            Book on WhatsApp
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-pink-50 p-10 rounded-3xl shadow-xl"
        >
          <form className="space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl border border-pink-100 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-xl border border-pink-100 outline-none"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-4 rounded-xl border border-pink-100 outline-none"
            ></textarea>

            <button
              className="w-full py-4 rounded-xl bg-pink-500 text-white text-lg hover:bg-pink-600 transition"
            >
              Send Message
            </button>

          </form>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;