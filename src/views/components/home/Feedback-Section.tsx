import { motion } from "framer-motion";

const FeedbackSection: React.FC = () => {
  return (
    <section className="py-16">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-4 md:px-8"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-[#2a3990] text-center mb-10">
          Kirimkan Kritik & Saran
        </h2>

        <motion.form
          action="https://api.web3forms.com/submit"
          method="POST"
          className="bg-white rounded-2xl shadow-md p-6 md:p-10 space-y-6"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {/* Web3Forms requires hidden access key */}
          <input
            type="hidden"
            name="access_key"
            value="9100b2fa-9903-40a4-b817-59c04d0adb78"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-[#2a3990] mb-1"
              >
                Nama
              </label>
              <input
                type="text"
                name="name"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-[#2a3990]"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[#2a3990] mb-1"
              >
                Email
              </label>
              <input
                type="email"
                name="email"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-[#2a3990]"
              />
            </div>

            <div>
              <label
                htmlFor="organization"
                className="block text-sm font-medium text-[#2a3990] mb-1"
              >
                Instansi / Organisasi
              </label>
              <input
                type="text"
                name="organization"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-[#2a3990]"
              />
            </div>

            <div>
              <label
                htmlFor="job"
                className="block text-sm font-medium text-[#2a3990] mb-1"
              >
                Pekerjaan
              </label>
              <input
                type="text"
                name="job"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-[#2a3990]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-[#2a3990] mb-1"
            >
              Kritik dan Saran
            </label>
            <textarea
              name="message"
              rows={4}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-[#2a3990]"
            />
          </div>

          <div className="text-right">
            <button
              type="submit"
              className="bg-[#2a3990] text-white font-semibold px-6 py-2 rounded-lg hover:bg-[#1e2e7a] transition"
            >
              Kirim
            </button>
          </div>
        </motion.form>
      </motion.div>
    </section>
  );
};

export default FeedbackSection;
