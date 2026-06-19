import React from 'react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#04010a] border-t border-zinc-900 pt-20 pb-8 text-zinc-400">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16">
        
        <div className="lg:col-span-5 space-y-6">
          <h3 className="text-2xl font-black text-white uppercase tracking-wider">Get in Touch</h3>
          <p className="text-sm font-light leading-relaxed max-w-sm">
            India: Saket house, Nr Navale Hospital, Narhe Pune. 411041
          </p>
          <div className="space-y-2 text-sm font-medium">
            <p>Email: <a href="mailto:info@ilitecode.com" className="text-cyan-400 hover:underline">info@ilitecode.com</a></p>
            <p>Phone: <a href="tel:+918127288127" className="text-purple-400 hover:underline">+91-8127288127</a></p>
          </div>
          <button className="px-6 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 font-semibold text-xs uppercase tracking-wider hover:bg-zinc-800 transition-colors">
            Learn More
          </button>
        </div>

        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Our Story</h4>
          <ul className="space-y-2.5 text-sm font-light">
            <li><a href="#about" className="hover:text-white transition-colors">Projects</a></li>
            <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Our Newsletter</h4>
          <p className="text-xs font-light leading-relaxed">
            Your source for the latest tech trends, industry insights, and exclusive updates delivered straight to your inbox.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 pt-2">
            <input 
              type="email" 
              placeholder="Enter corporate email" 
              className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
            />
            <button className="px-4 py-2.5 rounded-xl bg-cyan-500 text-black font-bold text-xs uppercase tracking-wider hover:bg-cyan-400 transition-colors">
              Join
            </button>
          </form>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-zinc-900/60 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium tracking-wide">
        <p>&copy; {new Date().getFullYear()} info@ilitecode.com. All rights reserved.</p>
        <p className="text-zinc-600 uppercase">Secure Infrastructure Layer Active</p>
      </div>
    </footer>
  );
}