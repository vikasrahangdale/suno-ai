import { motion } from "framer-motion";

const features = [
  {
    title: "10 Free songs, daily",
    desc: "Turn any moment into customized music instantly — from your commute to inside jokes. Express what words can't. Free forever, no subscription needed.",
    img: "/highlight.png",
  },
  {
    title: "Free AI music generator",
    desc: "Discover what's possible when anyone can make music. Access the market-leading AI song generator to explore millions of songs — remixes, jokes, and raw emotion.",
    img: "/highlight-2.png",
  },
  {
    title: "Share it with the world",
    desc: "Make music that matters to you, then share it with people who'll feel it too. From your inner circle to millions of music fans, your next track can go far.",
    img: "/highlight 6.png",
  },
  {
    title: "10 Free songs, daily",
    desc: "Turn any moment into customized music instantly — from your commute to inside jokes. Express what words can't. Free forever, no subscription needed.",
    img: "/highlight 6.png",
  },
  {
    title: "Free AI music generator",
    desc: "Discover what's possible when anyone can make music. Access the market-leading AI song generator to explore millions of songs — remixes, jokes, and raw emotion.",
    img: "/highlight 4.png",
  },
  {
    title: "Share it with the world",
    desc: "Make music that matters to you, then share it with people who'll feel it too. From your inner circle to millions of music fans, your next track can go far.",
    img: "/highlight 3.png",
  },
];

const cardVariant = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

const createContainer = (delay = 0) => ({
  hidden: { opacity: 0, x: -200 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      delay,
      duration: 1.2,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
});

const ThirdPage = () => {
  return (
    <section className="min-h-screen bg-[#0b0b0b] text-white py-24 px-8 md:px-20 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="text-start mb-20"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Everything you need to <br />
          make music <span className="text-white">your way</span>
        </h1>
        <p className="text-white/60 text-start max-w-2xl text-lg">
          Whether you're creating for fun or crafting your next hit — we've got
          all the tools you need.
        </p>
      </motion.div>

      <motion.div
        variants={createContainer(0)} 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12"
      >
        {features.slice(0, 3).map((item, i) => (
          <motion.div
            key={i}
            variants={cardVariant}
            className="bg-[#141414] rounded-3xl p-8 shadow-lg border border-white/10 transition-all duration-700 flex flex-col justify-between hover:-translate-y-1"
          >
            <div>
              <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                {item.desc}
              </p>
            </div>

            <motion.div
              className="mt-auto w-full h-[250px] overflow-hidden rounded-2xl"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-[250px] h-[250px] p-8 mx-auto object-contain"
              />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        variants={createContainer(0.8)} 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
      >
        {features.slice(3).map((item, i) => (
          <motion.div
            key={i}
            variants={cardVariant}
            className="bg-[#141414] rounded-3xl p-8 shadow-lg border border-white/10 transition-all duration-700 flex flex-col justify-between hover:-translate-y-1"
          >
            <div>
              <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                {item.desc}
              </p>
            </div>

            <motion.div
              className="mt-auto w-full h-[250px] overflow-hidden rounded-2xl"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-[250px] h-[250px] p-8 mx-auto object-contain"
              />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default ThirdPage;
