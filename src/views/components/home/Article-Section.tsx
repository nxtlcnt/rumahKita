import { useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { articles } from "../../../data/articles";

const ArticleSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center mb-6">
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-[#2a3990]"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 50,
              damping: 10,
              duration: 0.8,
            }}
            viewport={{ once: true }}
          >
            Artikel Terbaru
          </motion.h2>

          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="p-2 rounded-full bg-[#e5e8f4] hover:bg-[#d3d7ea] text-[#2a3990] font-bold"
              aria-label="Geser ke kiri"
            >
              &lt;
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2 rounded-full bg-[#e5e8f4] hover:bg-[#d3d7ea] text-[#2a3990] font-bold"
              aria-label="Geser ke kanan"
            >
              &gt;
            </button>
          </div>
        </div>

        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth"
          >
            {articles.map((article, index) => (
              <motion.div
                key={article.slug}
                className="flex-shrink-0 w-64 md:w-80 bg-[#f5f6fa] rounded-2xl shadow p-4"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                transition={{
                  type: "spring",
                  stiffness: 60,
                  damping: 12,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
              >
                <Link to={`/articles/${article.slug}`} className="block group">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-40 object-cover rounded-xl mb-4 transition-transform group-hover:scale-105 duration-300"
                  />
                  <p className="text-sm text-[#2a3990] font-medium mb-1">
                    {article.tags[0] || "Artikel"}
                  </p>
                  <h3 className="text-lg font-semibold text-[#2a3990] group-hover:underline">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                    {article.description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArticleSection;
