import React from 'react';
import Navbar from './components/Navbar';
import SceneCanvas from './components3d/SceneCanvas'; 
import Hero from './components/Hero';
import WorkProcess from './components/WorkProcess';
import WhyChooseUs from './components/WhyChooseUs';
import Solutions from './components/Solutions';
import Stats from './components/Stats';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    // Removed bg-[#070212] from here so it doesn't mask the canvas
    <div className="relative min-h-screen w-full text-white overflow-x-hidden select-none font-sans antialiased scroll-smooth">
      
      {/* Base Layer: 3D Scene running smoothly at z-0 */}
      <SceneCanvas />

      {/* Foreground Layer: All interface elements explicitly layered above at z-10 */}
      <div className="relative z-10 w-full pointer-events-none">
        
        {/* Enable pointer events only for interactive components */}
        <div className="pointer-events-auto">
          <Navbar />
          <WhatsAppButton />
          <Hero />
          <WorkProcess />
          <WhyChooseUs />
          <Solutions />
          <Stats />
          <Footer />
        </div>

      </div>
    </div>
  );
}