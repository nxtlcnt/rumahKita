import { articles } from "../../data/articles";
import ArticleCard from "../components/article/Article-Card";
import FeaturedArticle from "../components/article/Featured-Article";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion"; // ⬅️ tambah import ini

export default function Articles() {
  return (
    <>
      <Navbar />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6 leading-tight">
            Cerita Seputar Hunian
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Artikel dan panduan ringan tentang rumah, lingkungan, dan pilihan
            tempat tinggal.
          </p>
        </motion.div>

        {/* Featured Article */}
        {articles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mb-24"
          >
            <FeaturedArticle article={articles[0]} />
          </motion.div>
        )}

        {/* Grid of Other Articles */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15, // efek keluar satu-satu
              },
            },
          }}
          className="grid gap-y-16 md:grid-cols-2 lg:grid-cols-3 md:gap-x-12"
        >
          {articles.slice(1).map((article) => (
            <motion.div
              key={article.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ArticleCard article={article} />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  );
}
