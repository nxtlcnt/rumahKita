import React from "react";
import { motion } from "framer-motion";

const TeamSection: React.FC = () => {
  const teamMembers = [
    {
      name: "Zahra Salsabila",
      role: "Project Manager",
      photo: "/images/member/jahro.png",
    },
    {
      name: "Fatimah Aufadin",
      role: "UI/UX Designer",
      photo: "/images/member/fadin.png",
    },
    {
      name: "Ananda Gunawan",
      role: "GIS Analyst",
      photo: "/images/member/nanda.png",
    },
    {
      name: "Reza Ubaidillah",
      role: "Backend Engineer",
      photo: "/images/member/obed.png",
    },
    {
      name: "Satya Wicaksana",
      role: "Frontend Engineer",
      photo: "/images/member/satya.png",
    },
  ];

  return (
    <section className="py-16 text-center bg-white">
      <motion.h2
        className="text-2xl md:text-3xl font-bold text-blue-900 mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Who is Behind rumahKita
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-10 max-w-6xl mx-auto">
        {teamMembers.map((member, index) => (
          <motion.div
            key={index}
            className="w-36 md:w-44 flex flex-col items-center space-y-3 px-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: Math.min(index * 0.2, 1) }} // cap delay
            viewport={{ once: true }}
          >
            <img
              src={member.photo}
              alt={member.name}
              loading="lazy" // lazy load gambar
              className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover shadow"
            />
            <div className="text-center">
              <p className="text-base md:text-lg font-semibold text-blue-900">
                {member.name}
              </p>
              <p className="text-sm text-blue-700 italic">{member.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
