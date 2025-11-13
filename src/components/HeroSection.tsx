import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Sliders, Image } from "lucide-react";
import "remixicon/fonts/remixicon.css";

const HeroSection = () => {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const texts = [
    "Make a jazz song about watering my plants",
    "Make a house song about quitting your job",
  ];
  const [prompt, setPrompt] = useState("");

  useEffect(() => {
    let charIndex = 0;
    let deleting = false;
    const speed = 80;
    const interval = setInterval(() => {
      const current = texts[textIndex];
      if (!deleting) {
        setDisplayText(current.slice(0, charIndex));
        charIndex++;
        if (charIndex > current.length + 10) deleting = true;
      } else {
        setDisplayText(current.slice(0, charIndex));
        charIndex--;
        if (charIndex < 0) {
          deleting = false;
          setTextIndex((p) => (p + 1) % texts.length);
        }
      }
    }, speed);
    return () => clearInterval(interval);
  }, [textIndex]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between">
      <img
        src="/hero.jpg"
        alt="Background"
        className="absolute top-0 left-0 w-full h-full object-cover -z-20"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent -z-10" />

<motion.div
  initial={{ x: -400, opacity: 0, rotate: -10, scale: 0.9 }}
  animate={{ x: 0, opacity: 1, rotate: -6, scale: 1 }}
  transition={{ duration: 1.2, ease: "easeOut" }}
  className="absolute left-[-20px] blur-[2px] top-1/4 w-65 h-96 rounded-2xl overflow-hidden backdrop-blur-lg bg-white/10 shadow-2xl hidden md:block"
>
  <img
    src="/left1.jpeg"
    alt="Left Card"
    className="w-full h-full object-cover opacity-80 scale-105 hover:scale-110 transition-transform duration-700"
  />
  <button className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/50 transition rounded-2xl">
    <i className="ri-play-circle-fill text-white text-5xl"></i>
  </button>
</motion.div>

<motion.div
  initial={{ x: 400, opacity: 0, rotate: 10, scale: 0.9 }}
  animate={{ x: 0, opacity: 1, rotate: 6, scale: 1 }}
  transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
  className="absolute right-[-20px] blur-[2px] top-1/4 w-65 h-96 rounded-2xl overflow-hidden backdrop-blur-lg bg-white/10 shadow-2xl hidden md:block"
>
  <img
    src="/left2.jpeg"
    alt="Right Card"
    className="w-full h-full object-cover opacity-80 scale-105 hover:scale-110 transition-transform duration-700"
  />
  <button className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/50 transition rounded-2xl">
    <i className="ri-play-circle-fill text-white text-5xl"></i>
  </button>
</motion.div>


      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="flex items-center justify-between px-2 md:px-4 py-4">
          <div className="text-white text-2xl md:text-3xl font-bold tracking-tight">
            SUNO
          </div>
          <div className="flex items-center gap-2">
            <button className="text-white/80 hover:text-white border border-white/10 px-4 py-2 rounded-full transition text-sm md:text-base font-medium">
              Sign In
            </button>
            <button className="bg-white text-black hover:bg-white/90 rounded-full px-4 py-2 font-medium transition">
              Sign Up
            </button>
          </div>
        </header>

        <main className="flex-1 flex flex-col items-center justify-center px-6 md:px-12 pb-20">
          <div className="max-w-5xl w-full space-y-8">
            <h1 className="text-white text-3xl mt-20 md:text-4xl lg:text-7xl font-semibold text-center leading-[40px]">
              <span>{displayText}</span>
              <span className="inline-block w-1 h-16 md:h-20 bg-white ml-1 animate-blink" />
            </h1>

            <p className="text-white/80 text-base mt-10 md:text-md text-center max-w-md mx-auto">
              Start with a simple prompt or dive into our pro editing tools —
              your next track is just a step away.
            </p>

            <div className="w-full max-w-3xl mx-auto">
              <div className="bg-[#35220e] shadow-[0_0_25px_rgba(255,200,0,0.3)] rounded-3xl p-4 mt-20 border border-yellow-200/10 backdrop-blur-md transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,0,0.5)]">
                <input
                  type="text"
                  placeholder="Chat to make music"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full bg-transparent text-white placeholder:text-white/40 text-lg outline-none mb-4"
                />

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button className="h-10 w-10 rounded-full bg-[#3c2e1b] text-white flex items-center justify-center transition">
                      <Plus className="h-5 w-5" />
                    </button>
                    <button className="h-10 rounded-full bg-[#3c2e1b] border-white/10 text-white gap-2 px-4 flex items-center transition">
                      <Sliders className="h-4 w-4" />
                      <span className="text-sm font-medium">Advanced</span>
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="h-10 w-10 rounded-full bg-[#3c2e1b] text-white flex items-center justify-center transition">
                      <Image className="h-5 w-5" />
                    </button>
                    <button className="h-10 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 hover:opacity-90 text-white gap-2 px-6 shadow-lg flex items-center justify-center transition">
                      <i className="ri-music-ai-line text-xl"></i>
                      <span className="text-sm font-semibold">Create</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <footer className="pb-12 px-6 md:px-12 overflow-hidden relative">
          <div className="relative w-[60vw] overflow-hidden mx-auto">
            <div className="flex items-center justify-start gap-16 opacity-40 animate-logoMarquee">
              <div className="text-white text-xl md:text-2xl font-bold tracking-wide">
                billboard
              </div>
              <div className="text-white text-xl md:text-2xl font-bold tracking-wider">
                COMPLEX
              </div>
              <div className="text-white text-xl md:text-2xl font-serif font-bold">
                Forbes
              </div>
              <div className="text-white text-xl md:text-2xl italic font-serif">
                RollingStone
              </div>
              <div className="text-white text-xl md:text-2xl italic font-serif">
                VARIETY
              </div>
              <div className="text-white text-xl md:text-2xl font-bold tracking-wide">
                billboard
              </div>
              <div className="text-white text-xl md:text-2xl font-bold tracking-wider">
                COMPLEX
              </div>
              <div className="text-white text-xl md:text-2xl font-serif font-bold">
                Forbes
              </div>
              <div className="text-white text-xl md:text-2xl italic font-serif">
                RollingStone
              </div>
              <div className="text-white text-xl md:text-2xl italic font-serif">
                VARIETY
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default HeroSection;
