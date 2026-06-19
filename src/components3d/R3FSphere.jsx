import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function R3FSphere() {
  const pointsRef = useRef(null);
  const panelsGroupRef = useRef(null);
  const particleCount = 1000;

  // Pre-allocate spatial cloud matrices with a 60/40 split theme distribution
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const cols = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8.0;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 5.0;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2.0;

      if (Math.random() > 0.4) {
        // Electric Neon Blue Layer
        cols[i * 3] = 0.0;     
        cols[i * 3 + 1] = 0.72; 
        cols[i * 3 + 2] = 1.0;  
      } else {
        // Cyber Warning Red Layer
        cols[i * 3] = 1.0;     
        cols[i * 3 + 1] = 0.0;  
        cols[i * 3 + 2] = 0.26; 
      }
    }
    return [pos, cols];
  }, []);

  const panelData = useMemo(() => [
    { pos: [1.8, 0.6, -0.2], size: [0.9, 0.6, 0.1], color: '#00b7ff' },
    { pos: [2.2, -0.7, 0.2], size: [0.7, 0.5, 0.1], color: '#ff0044' },
    { pos: [-2.0, -0.8, -0.5], size: [1.1, 0.7, 0.1], color: '#00b7ff' }
  ], []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const { x: mx, y: my } = state.pointer;

    // Fluid background ambient wave spin tracking loop
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.03;
      pointsRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;
    }

    // Parallax interactive cursor translation matrix
    if (panelsGroupRef.current) {
      panelsGroupRef.current.rotation.y = THREE.MathUtils.lerp(panelsGroupRef.current.rotation.y, mx * 0.25, 0.05);
      panelsGroupRef.current.rotation.x = THREE.MathUtils.lerp(panelsGroupRef.current.rotation.x, -my * 0.2, 0.05);
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          vertexColors
          transparent
          opacity={0.7}
          sizeAttenuation={true}
          depthWrite={false} /* Avoids box clipping issues with web text containers */
          blending={THREE.AdditiveBlending}
        />
      </points>

      <group ref={panelsGroupRef}>
        {panelData.map((panel, idx) => (
          <group key={idx} position={panel.pos}>
            <mesh>
              <boxGeometry args={panel.size} />
              <meshBasicMaterial
                color={panel.color}
                wireframe
                transparent
                opacity={0.18}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export default R3FSphere;