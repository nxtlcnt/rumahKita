import React from "react";
import { motion } from "framer-motion";
import { Home, Users, LayoutDashboard, LifeBuoy } from "lucide-react";

const features = [
  {
    icon: Home,
    title: "Rekomendasi lokasi rumah berbasis unit kecamatan",
  },
  {
    icon: Users,
    title: "Community based for sustainability",
    italic: true,
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard yang interaktif",
  },
  {
    icon: LifeBuoy,
    title: "Aksesibilitas untuk semua orang",
  },
];

const FeatureSection: React.FC = () => {
  return (
    <section className="py-16 px-4 text-center bg-white">
      <motion.h2
        className="text-2xl md:text-3xl font-bold text-[#2a3990] mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        What Are You Looking for?
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 max-w-6xl mx-auto">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-center space-y-4 px-4"
            >
              <div className="w-24 h-24 flex items-center justify-center bg-gray-100 rounded-full shadow">
                <Icon className="w-12 h-12 text-[#2a3990]" />
              </div>
              <p
                className={`text-base md:text-lg text-[#2a3990] text-center ${
                  feature.italic ? "italic font-semibold" : "font-medium"
                }`}
              >
                {feature.title}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default FeatureSection;
