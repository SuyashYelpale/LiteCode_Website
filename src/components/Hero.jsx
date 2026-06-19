import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="w-full min-h-screen flex flex-col justify-center items-center px-6 text-center relative pt-20">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-4xl z-10"
      >
        <div className="inline-block mb-4 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-950/60 text-xs font-semibold tracking-widest text-cyan-400 uppercase">
          Crafting Project Specific Solutions with Expertise
        </div>

        <h1 className="text-5xl md:text-8xl font-black tracking-tight leading-none text-white">
          WE BUILD THE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
            FUTURE DIGITAL
          </span>
        </h1>

        <p className="mt-6 text-base md:text-xl text-zinc-400 max-w-xl mx-auto font-light leading-relaxed">
          We’re a creative company that focuses on establishing long-term relationships with customers through precise visual engineering.
        </p>

        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <a href="#solutions" className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold text-sm tracking-wide hover:opacity-90 transition-all shadow-[0_0_30px_rgba(0,240,255,0.25)] transform hover:-translate-y-0.5">
            Explore Now
          </a>
          <a href="#contact" className="px-8 py-3.5 rounded-xl border border-zinc-700 bg-zinc-900/40 backdrop-blur-sm text-white font-semibold text-sm hover:bg-zinc-800/60 transition-all">
            Contact Us
          </a>
        </div>
      </motion.div>
    </section>
  );
}