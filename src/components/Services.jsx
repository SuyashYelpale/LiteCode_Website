import React from 'react';
import { motion } from 'framer-motion';

const servicesData = [
  {
    title: "24/7 Support",
    text: "LiteCode offers round-the-clock support, ensuring assistance is available whenever you need it."
  },
  {
    title: "Strategize",
    text: "Armed with a comprehensive understanding of your business, we develop tailored strategies and solutions to address your unique needs. Our team of experts leverages their industry knowledge and technical expertise to design a roadmap that aligns with your objectives and maximizes ROI."
  },
  {
    title: "Implement",
    text: "With the strategy in place, we embark on the implementation phase, bringing your vision to life. Our dedicated team of professionals works closely with you to deploy cutting-edge technologies, integrate systems, optimize processes, and ensure a seamless transition to the new solution."
  },
  {
    title: "Optimize",
    text: "We don't stop at implementation. Our commitment to your success extends to the optimization phase. We continuously monitor, analyze, and refine the solution, leveraging data-driven insights and industry best practices to drive continuous improvement, enhance efficiency, and stay ahead in an ever-evolving technology landscape."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 w-full relative z-10 border-t border-zinc-900 bg-[#090416]/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-bold tracking-widest text-neonCyan uppercase">Our Work Process</p>
          <h2 className="text-3xl md:text-5xl font-black mt-3 leading-tight text-white uppercase">
            The service we offer is specifically designed to meet your needs.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-zinc-950/40 border border-zinc-800/60 hover:border-neonCyan/30 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-neonCyan transition-colors">
                  {service.title}
                </h3>
                <p className="mt-4 text-zinc-400 text-sm leading-relaxed font-light">
                  {service.text}
                </p>
              </div>
              <a href="#contact" className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-300 hover:text-neonPurple transition-colors">
                Learn More <span>&rarr;</span>
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}