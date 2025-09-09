import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center bg-no-repeat relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center bg-no-repeat opacity-30 z-0"></div>

      <motion.img
        src="/images/grand-logo.png"
        alt="RumahKita Logo"
        className="w-md md:w-lg mb-3 drop-shadow-lg relative z-10"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      />

      <motion.p
        className="text-white max-w-xl text-base md:text-lg mb-8 leading-relaxed bg-gray-700/55 px-4 py-2 rounded-md relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        WebGIS <strong>"rumahKita"</strong> adalah situs yang dapat digunakan
        untuk melihat lokasi terbaik berdasarkan aspek ekonomi, sosial, dan
        lahan dalam pembangunan rumah berkelanjutan
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="relative z-10"
      >
        <Link
          to="/maps"
          className="text-[#2a3990] font-bold px-6 py-3 rounded-full shadow hover:shadow-md transition"
          style={{ backgroundColor: "rgba(255, 255, 255, 0.7)" }}
        >
          Explore the Map
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
