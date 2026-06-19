import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import R3FSphere from './R3FSphere';

function SceneCanvas() {
  return (
    // Changed -z-10 to z-0 and placed the core background color directly here
    <div className="fixed inset-0 w-full h-full z-0 bg-[#070212] overflow-hidden pointer-events-none">
      {/* Ambient neon background glow fields */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(0,183,255,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(24,119,242,0.06),transparent_50%)]" />

      <Canvas
        camera={{ position: [0, 0, 3.0], fov: 60 }}
        gl={{ 
          antialias: true,
          alpha: true,
          powerPreference: "high-performance"
        }}
      >
        <Suspense fallback={null}>
          <R3FSphere />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default SceneCanvas;