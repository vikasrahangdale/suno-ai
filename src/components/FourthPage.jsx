import { motion } from "framer-motion";
import "remixicon/fonts/remixicon.css";

const textVariant = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.4,
      ease: [0.25, 1, 0.5, 1],
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.25 },
  },
};

const FourthPage = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden text-center text-white bg-[#0c0c0c]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/Aura-1-Hero-Web.jpg')" }}
      />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.5)_50%,rgba(0,0,0,0.8)_80%,rgba(0,0,0,1)_100%)]" />
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 2 }}
        viewport={{ once: true }}
        className="absolute inset-0 mix-blend-soft-light bg-[radial-gradient(circle_at_center,rgba(255,80,0,0.25),rgba(255,0,120,0.15),rgba(0,0,0,0.9))]"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-20 px-6"
      >
        <motion.h1
          variants={textVariant}
          className="text-6xl md:text-8xl font-semibold mb-4 drop-shadow-[0_4px_15px_rgba(0,0,0,0.6)]"
        >
          The #1 AI <br /> <span className="text-white">music</span> app
        </motion.h1>

        <motion.p
          variants={textVariant}
          className="text-white/70 max-w-2xl mx-auto mb-14"
        >
          Where you can discover, create, and share from anywhere — because music
          has no boundaries.
        </motion.p>

        <motion.div
          variants={staggerContainer}
          className="flex flex-col md:flex-row gap-6 justify-center items-center"
        >
          <motion.div
            variants={textVariant}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="bg-black/10 border border-white/10 rounded-2xl p-8 backdrop-blur-md w-[300px] md:w-[310px] flex flex-col items-center justify-center"
          >
            <div className="flex items-center gap-2 mb-2 text-white/90">
              <i className="ri-apple-line text-2xl" />
              <span className="text-lg font-medium">Top 10 music app</span>
            </div>

            <div className="text-2xl mt-16">4.9 ⭐</div>
            <p className="text-sm text-white/60 mb-6">363k+ reviews</p>

            <button className="bg-white text-black font-semibold px-6 py-2 rounded-full transition hover:bg-gray-100">
              <i className="ri-apple-line mr-2"></i>Download on iPhone
            </button>
          </motion.div>

          <motion.div
            variants={textVariant}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="bg-black/10 border border-white/10 rounded-2xl p-8 backdrop-blur-md w-[300px] md:w-[310px] flex flex-col items-center justify-center"
          >
            <div className="flex items-center gap-2 mb-2 text-white/90">
              <i className="ri-google-play-line text-2xl" />
              <span className="text-lg font-medium">Top 10 music app</span>
            </div>

            <div className="text-2xl mt-16">4.8 ⭐</div>
            <p className="text-sm text-white/60 mb-6">653k+ reviews</p>

            <button className="bg-white text-black text-sm font-semibold px-8 py-2 rounded-full transition hover:bg-gray-100">
              <i className="ri-google-play-line mr-2"></i>Download on Android
            </button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FourthPage;
