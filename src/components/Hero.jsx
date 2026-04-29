"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-20">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-40"
      >
        <source
          src="/generated_the_video_also_have.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-black/40 z-0 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg font-serif">
            The Purest Choice <br />
            <span className="text-mychoice-yellow">For Your Family</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-2xl text-mychoice-cream mb-10 max-w-3xl mx-auto drop-shadow-md"
        >
          Experience the authentic taste of health and purity with MyChoice Cooking Oils. 
          100% natural, cold-pressed, and packed with essential nutrients.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button className="bg-mychoice-yellow text-mychoice-green px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-all shadow-xl hover:scale-105">
            Explore Products
          </button>
          <button className="bg-transparent border-2 border-mychoice-cream text-mychoice-cream px-8 py-4 rounded-full font-bold text-lg hover:bg-mychoice-cream hover:text-mychoice-green transition-all shadow-xl hover:scale-105">
            Read Our Blog
          </button>
        </motion.div>
      </div>
    </div>
  );
}
