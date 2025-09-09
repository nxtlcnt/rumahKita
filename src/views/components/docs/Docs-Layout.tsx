import Sidebar from "./Sidebar";
import Navbar from "../Navbar";
import ScrollProgress from "./Scroll-Progress";
import { motion } from "framer-motion";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <ScrollProgress />
      <Navbar />
      <div className="flex max-w-6xl mx-auto pt-20">
        <Sidebar />
        <main className="flex-1 py-8 px-28">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
