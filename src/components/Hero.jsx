


import { motion } from "framer-motion";
import imagebed from "../assets/imagebed.jpg";

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center text-white">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={imagebed}
          alt="Bedsheet"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative text-center px-4">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          Premium Bedsheets Collection
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-lg md:text-xl mb-6"
        >
          Comfort & Style for Your Perfect Sleep
        </motion.p>

        <motion.button
          onClick={() =>
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })
  }
  className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
>
  Shop Now
        </motion.button>

      </div>
    </section>
  );
};

export default Hero;