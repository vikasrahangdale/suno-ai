import { motion } from "framer-motion";
import { useRef } from "react";
import { Play } from "lucide-react";

// Sample song list
const songs = [
  { title: "@devanibiza", img: "/left4.jpeg" },
  { title: "@devanibiza", img: "/left3.jpeg" },
  { title: "@devanibiza", img: "/left2.jpeg" },
  { title: "@devanibiza", img: "/left1.jpeg" },
  { title: "@devanibiza", img: "/left2.jpeg" },
  { title: "Liberty", img: "/left1.jpeg" },
  { title: "almost home", img: "/left3.jpeg" },
  { title: "Bittersweet Gravity", img: "/left2.jpeg" },
  { title: "Delapidated (Cover)", img: "/left1.jpeg" },
  { title: "Moth Among the Stars (Live)", img: "/left2.jpeg" },
  { title: "Liberty", img: "/left1.jpeg" },
  { title: "I am in - I am out EDM", img: "/left4.jpeg" },
  { title: "almost home", img: "/left3.jpeg" },
  { title: "Bittersweet Gravity", img: "/left2.jpeg" },
  { title: "@milesmusickid", img: "/left1.jpeg" },
  { title: "Moth Among the Stars (Live)", img: "/left2.jpeg" },
  { title: "Liberty", img: "/left1.jpeg" },
  { title: "@milesmusickid", img: "/left4.jpeg" },
  { title: "almost home", img: "/left3.jpeg" },
  { title: "@milesmusickid", img: "/left2.jpeg" },
  { title: "Delapidated (Cover)", img: "/left1.jpeg" },
  { title: "Moth Among the Stars (Live)", img: "/left2.jpeg" },
  { title: "@milesmusickid", img: "/left1.jpeg" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.25, 1, 0.5, 1] },
  },
};

const FifthPage = () => {
  const scrollRef = useRef(null);
  let isDown = false;
  let startX;
  let scrollLeft;

  const handleMouseDown = (e) => {
    isDown = true;
    scrollRef.current.classList.add("cursor-grabbing");
    startX = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft = scrollRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDown = false;
    scrollRef.current.classList.remove("cursor-grabbing");
  };

  const handleMouseUp = () => {
    isDown = false;
    scrollRef.current.classList.remove("cursor-grabbing");
  };

  const handleMouseMove = (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-white py-28 px-50 overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-6xl mb-4 font-semibold"
        >
          Explore and get <br />
          <span className="text-white">inspired</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-white/70 max-w-md mx-auto text-base md:text-lg"
        >
          Join the #1 AI music generator. Create songs, remix tracks, make beats,
          and share your music with millions — free forever.
        </motion.p>
      </motion.div>

      <motion.div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className="flex gap-6 overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing select-none pb-6 scroll-smooth"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {songs.map((song, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="min-w-[240px] rounded-2xl overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group"
          >
            <div className="relative">
              <img
                src={song.img}
                alt={song.title}
                className="w-[270px] h-[350px] object-cover rounded-2xl"
              />
              <div className="absolute inset-0 flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                <Play className="text-white w-10 h-10" />
              </div>
            </div>
            <div className="p-3 text-center">
              <h3 className="font-semibold text-base truncate">{song.title}</h3>
              <p className="text-sm text-gray-400">{song.artist}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default FifthPage;
