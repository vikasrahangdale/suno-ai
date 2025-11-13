import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Play, Heart } from "lucide-react";

const songs = [
  { title: "I am in - I am out EDM", artist: "EUMAK4U", img: "/left4.jpeg", plays: "32K", likes: "948" },
  { title: "almost home", artist: "Making Music Is Life", img: "/left3.jpeg", plays: "37K", likes: "1.2K" },
  { title: "Bittersweet Gravity", artist: "Wistaria Addict", img: "/left2.jpeg", plays: "58K", likes: "1.8K" },
  { title: "Delapidated (Cover)", artist: "DeeBeetttZZ", img: "/left1.jpeg", plays: "67K", likes: "1.3K" },
  { title: "Moth Among the Stars (Live)", artist: "Sam", img: "/left2.jpeg", plays: "71K", likes: "1.7K" },
  { title: "Liberty", artist: "Dimax", img: "/left1.jpeg", plays: "80K", likes: "2K" },
    { title: "I am in - I am out EDM", artist: "EUMAK4U", img: "/left4.jpeg", plays: "32K", likes: "948" },
  { title: "almost home", artist: "Making Music Is Life", img: "/left3.jpeg", plays: "37K", likes: "1.2K" },
  { title: "Bittersweet Gravity", artist: "Wistaria Addict", img: "/left2.jpeg", plays: "58K", likes: "1.8K" },
  { title: "Delapidated (Cover)", artist: "DeeBeetttZZ", img: "/left1.jpeg", plays: "67K", likes: "1.3K" },
  { title: "Moth Among the Stars (Live)", artist: "Sam", img: "/left2.jpeg", plays: "71K", likes: "1.7K" },
  { title: "Liberty", artist: "Dimax", img: "/left1.jpeg", plays: "80K", likes: "2K" },
    { title: "I am in - I am out EDM", artist: "EUMAK4U", img: "/left4.jpeg", plays: "32K", likes: "948" },
  { title: "almost home", artist: "Making Music Is Life", img: "/left3.jpeg", plays: "37K", likes: "1.2K" },
  { title: "Bittersweet Gravity", artist: "Wistaria Addict", img: "/left2.jpeg", plays: "58K", likes: "1.8K" },
  { title: "Delapidated (Cover)", artist: "DeeBeetttZZ", img: "/left1.jpeg", plays: "67K", likes: "1.3K" },
  { title: "Moth Among the Stars (Live)", artist: "Sam", img: "/left2.jpeg", plays: "71K", likes: "1.7K" },
  { title: "Liberty", artist: "Dimax", img: "/left1.jpeg", plays: "80K", likes: "2K" },
    { title: "I am in - I am out EDM", artist: "EUMAK4U", img: "/left4.jpeg", plays: "32K", likes: "948" },
  { title: "almost home", artist: "Making Music Is Life", img: "/left3.jpeg", plays: "37K", likes: "1.2K" },
  { title: "Bittersweet Gravity", artist: "Wistaria Addict", img: "/left2.jpeg", plays: "58K", likes: "1.8K" },
  { title: "Delapidated (Cover)", artist: "DeeBeetttZZ", img: "/left1.jpeg", plays: "67K", likes: "1.3K" },
  { title: "Moth Among the Stars (Live)", artist: "Sam", img: "/left2.jpeg", plays: "71K", likes: "1.7K" },
  { title: "Liberty", artist: "Dimax", img: "/left1.jpeg", plays: "80K", likes: "2K" },
];

const SecondPage = () => {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const move = (x - startX) * 1.8;
    scrollRef.current.scrollLeft = scrollLeft - move;
  };

  const riseUp = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="min-h-screen bg-[#0c0c0c] text-white py-28 px-0 overflow-hidden">
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={riseUp}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
          Mind blowing <br />
          <span className="text-white">song quality</span>
        </h1>
        <p className="text-white/70 max-w-2xl mx-auto text-base md:text-lg">
          Whether you have a melody in your head, lyrics you’ve written, or just a
          feeling you want to hear — Suno makes high-quality music creation accessible to all.
        </p>
      </motion.div>

      <motion.div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className="flex gap-6 overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing select-none pb-6 scroll-smooth"
        variants={riseUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {songs.map((song, index) => (
          <motion.div
            key={index}
            className="min-w-[280px] bg-[#111] rounded-2xl overflow-hidden transition-transform duration-500"
          >
            <div className="relative">
              <img
                src={song.img}
                alt={song.title}
                className="w-[270px] h-[350px] object-cover rounded-2xl"
              />
              <div className="absolute inset-0 flex mr-50 items-start justify-center mt-3">
                <Play className="text-white opacity-90 w-5 h-5" />
              </div>
            </div>

            <div className="p-3">
              <div className="flex items-center gap-2 text-sm mb-1">
                <span className="flex items-center gap-1 text-gray-300">▶ {song.plays}</span>
                <span className="flex items-center gap-1 text-gray-300">
                  <Heart size={14} /> {song.likes}
                </span>
              </div>
              <h3 className="font-semibold text-base truncate">{song.title}</h3>
              <p className="text-sm text-gray-400">{song.artist}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default SecondPage;
