import React from 'react';
import { motion } from 'framer-motion';

function HeroOverlay() {
  return (
    <section id="hero" className="w-full h-screen flex flex-col justify-center items-center px-6 text-center">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-4xl"
      >
        <h1 className="text-5xl md:text-8xl font-black tracking-tight leading-none text-white">
          WE BUILD THE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonCyan to-neonPurple">
            FUTURE DIGITAL
          </span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-zinc-400 max-w-xl mx-auto font-light leading-relaxed">
          High-performance interactive web interfaces crafted beautifully through precise visual engineering.
        </p>
        <div className="mt-10 flex gap-4 justify-center pointer-events-auto">
          <button className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-neonCyan to-neonPurple text-black font-bold text-sm tracking-wide hover:opacity-90 transition-opacity shadow-[0_0_30px_rgba(0,240,255,0.2)]">
            Explore Portfolio
          </button>
          <button className="px-8 py-3.5 rounded-xl border border-zinc-700 bg-zinc-900/40 backdrop-blur-sm text-white font-semibold text-sm hover:bg-zinc-800/60 transition-colors">
            Get in Touch
          </button>
        </div>
      </motion.div>
    </section>
  );
}

export default HeroOverlay;