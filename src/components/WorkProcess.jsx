import React from 'react';
import { motion } from 'framer-motion';

export default function WorkProcess() {
  const steps = [
    { title: '24/7 Support', desc: 'LiteCode offers round-the-clock support, ensuring assistance is available whenever you need it.' },
    { title: 'Strategize', desc: 'Armed with a comprehensive understanding of your business, we develop tailored strategies and solutions to address your unique needs.' },
    { title: 'Implement', desc: 'With the strategy in place, we embark on the implementation phase, bringing your vision to life seamlessly.' },
    { title: 'Optimize', desc: 'We continuously monitor, analyze, and refine the solution, leveraging data-driven insights to drive continuous improvement.' }
  ];

  return (
    <section id="services" className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">Workflow System</h2>
        <p className="text-3xl md:text-5xl font-black text-white uppercase">Our Work Process</p>
        <p className="text-zinc-400 mt-3 text-sm max-w-md mx-auto">Designed specifically to scale alongside your infrastructure metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15 }}
            className="p-6 rounded-2xl border border-zinc-800/60 bg-zinc-900/20 backdrop-blur-md hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="text-3xl font-black text-zinc-800 group-hover:text-cyan-500/20 transition-colors mb-4">0{idx + 1}</div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-zinc-400 font-light text-sm leading-relaxed mb-6">{step.desc}</p>
            </div>
            <a href="#contact" className="text-xs font-bold text-cyan-400 uppercase tracking-wider group-hover:text-purple-400 transition-colors flex items-center gap-1">
              Learn More <span>&rarr;</span>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}