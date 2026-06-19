import React from 'react';

export default function Navbar() {
  const links = ['Home', 'About', 'Technology', 'Services', 'Career', 'Contact'];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
{/* Brand Logo - Exact Blue and Dark Orange Match */}
<div className="text-xl font-bold tracking-wide select-none">
  <span className="text-[#0096ff]">Lite</span>
  <span className="text-[#f37021]">Code</span>
</div>
        
        {/* Navigation Links - Matte Zinc to Deep Red Transition */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`} 
              className="text-xs font-semibold text-zinc-400 hover:text-red-500 transition-colors uppercase tracking-widest relative group"
            >
              {link}
              {/* Dynamic sliding red accent underline on hover */}
              <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-gradient-to-r from-red-600 to-red-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Action Button - Translucent Crimson Frame transitioning to Solid Glow */}
        <button className="px-6 py-2.5 rounded-xl border border-red-500/30 bg-red-500/5 text-red-400 text-xs font-bold uppercase tracking-wider hover:bg-gradient-to-r hover:from-red-600 hover:to-red-400 hover:text-white hover:border-transparent transition-all duration-300 hover:shadow-[0_0_25px_rgba(220,38,38,0.35)]">
          Launch Console
        </button>
        
      </div>
    </nav>
  );
}