import React from 'react';

export default function Stats() {
  const metrics = [
    { value: '55+', label: 'Completed Projects' },
    { value: '25+', label: 'Happy Customers' },
    { value: '10+', label: 'Expert Employees' },
    { value: '5+', label: 'Awards Won' }
  ];

  return (
    <section className="py-16 border-y border-zinc-900/60 bg-zinc-950/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="text-xs uppercase font-bold text-zinc-500 tracking-widest">Global Ecosystem Verification</p>
          <h3 className="text-lg font-bold text-white uppercase mt-1">Our Esteemed Clients</h3>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {metrics.map((m, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 tracking-tight">
                {m.value}
              </div>
              <div className="text-zinc-400 text-xs font-medium uppercase tracking-wider">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}