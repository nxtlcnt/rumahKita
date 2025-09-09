import React from "react";
import { motion } from "framer-motion";

const About: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16 flex flex-col md:flex-row items-center gap-10">
      <motion.img
        src="/images/oke-gas.png"
        alt="Logo OkeGas"
        className="w-40 h-40 object-contain"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      />

      <motion.div
        className="text-center md:text-left"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#2a3990] mb-4">
          OkeGas
        </h2>
        <p className="text-base md:text-lg text-[#2a3990] leading-relaxed">
          OkeGas merupakan tim yang terdiri dari mahasiswa Institut Teknologi
          Bandung (ITB) dan Universitas Gadjah Mada (UGM). Tim ini bertujuan
          untuk memudahkan instansi maupun individu dalam melakukan analisis
          spasial untuk menentukan lokasi terbaik dalam pembangunan rumah
          berkelanjutan yang memperhatikan aspek ekonomi, sosial, dan spasial.
        </p>
      </motion.div>
    </section>
  );
};

export default About;
