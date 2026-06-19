import React from 'react';
import { motion } from 'framer-motion';

export default function Solutions() {
  const highlights = [
    'Real-Time Insights', 
    'Customized Alerts & Notifications', 
    'Seamless Integration', 
    'Educational Resources', 
    'Security and Privacy'
  ];

  return (
    <section id="technology" className="py-24 max-w-7xl mx-auto px-6">
      <div className="p-8 md:p-12 rounded-3xl border border-zinc-800/80 bg-zinc-900/20 backdrop-blur-md relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400">Application Suite</h2>
          <p className="text-3xl md:text-4xl font-black text-white uppercase">Our Solutions</p>
          <p className="text-zinc-400 text-sm font-light leading-relaxed max-w-xl">
            We understand that managing operational overhead can be overwhelming. Our platform simplifies monitoring by providing intuitive tools to categorize data flows, map execution configurations, and track system resources effortlessly.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 gap-3">
          {highlights.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="px-4 py-3 rounded-xl bg-zinc-950/60 border border-zinc-800 flex items-center gap-3 hover:border-purple-500/40 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              <span className="text-sm font-semibold text-zinc-300">{item}</span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}