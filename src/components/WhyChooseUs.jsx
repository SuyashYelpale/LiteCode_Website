import React from 'react';
import { motion } from 'framer-motion';

export default function WhyChooseUs() {
  const features = ['Professional Design', 'Top-Notch Support', 'Exclusive Assets'];

  return (
    <section id="about" className="py-24 border-t border-zinc-900 bg-zinc-950/20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        <div className="lg:col-span-5 sticky top-28">
          <h2 className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-2">Core Value Matrix</h2>
          <p className="text-3xl md:text-5xl font-black text-white uppercase leading-tight">Why Choose Us?</p>
          <p className="text-zinc-400 mt-4 font-light leading-relaxed">
            We bring highly precise, modular tech solutions engineered to streamline digital operations and make life easier for our clients.
          </p>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl border border-zinc-800 bg-zinc-900/40 backdrop-blur-md"
          >
            <h3 className="text-xl font-bold text-cyan-400 mb-4">{features[0]}</h3>
            <p className="text-zinc-400 font-light text-sm leading-relaxed">
              LiteCode Professional Design provides sleek and intuitive solutions tailored to meet the demands of modern businesses. Our team of skilled designers crafts visually stunning interfaces with seamless functionality, ensuring an optimal user experience. With a focus on clean aesthetics and efficient usability, we deliver designs that captivate and engage audiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.slice(1).map((feat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-zinc-800/50 bg-zinc-900/10 backdrop-blur-sm"
              >
                <h3 className="text-lg font-bold text-white mb-2">{feat}</h3>
                <p className="text-zinc-500 text-xs font-light leading-relaxed">
                  Enterprise hardware pipelines and redundant structures deployed to maximize runtime speeds.
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}