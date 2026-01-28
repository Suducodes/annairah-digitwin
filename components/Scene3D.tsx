import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Grid, Text, Sphere, Box } from '@react-three/drei';
import * as THREE from 'three';

const InjuredMarker = ({ position, label, severity }: { position: [number, number, number], label: string, severity: string }) => {
  const ref = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.lookAt(state.camera.position);
    }
  });

  const color = severity === 'Critical' ? '#ef4444' : severity === 'High' ? '#f97316' : '#eab308';

  return (
    <group position={position}>
      <Sphere args={[0.3, 16, 16]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </Sphere>
      <group ref={ref} position={[0, 0.8, 0]}>
        <Text
          fontSize={0.3}
          color="white"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          {label}
        </Text>
        <Text
          position={[0, -0.35, 0]}
          fontSize={0.2}
          color={color}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.01}
          outlineColor="#000000"
        >
          {severity.toUpperCase()}
        </Text>
      </group>
    </group>
  );
};

const Vehicle = ({ position, rotation }: { position: [number, number, number], rotation: [number, number, number] }) => {
  return (
    <group position={position} rotation={rotation}>
        {/* Car Body */}
        <Box args={[2, 0.8, 4.5]} position={[0, 0.6, 0]}>
            <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.4} />
        </Box>
        <Box args={[1.8, 0.6, 2.5]} position={[0, 1.3, -0.2]}>
             <meshStandardMaterial color="#64748b" metalness={0.2} roughness={0.1} transparent opacity={0.8} />
        </Box>
        {/* Wheels */}
        <Box args={[2.1, 0.6, 0.6]} position={[0, 0.3, 1.5]}>
             <meshStandardMaterial color="#0f172a" />
        </Box>
        <Box args={[2.1, 0.6, 0.6]} position={[0, 0.3, -1.5]}>
             <meshStandardMaterial color="#0f172a" />
        </Box>
    </group>
  );
};

export const Scene3D: React.FC = () => {
  return (
    <div className="w-full h-full rounded-xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl relative">
      <div className="absolute top-4 left-4 z-10 bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded border border-slate-700 text-xs font-mono text-slate-300">
        LIVE DIGITAL TWIN
      </div>
      <Canvas camera={{ position: [8, 8, 8], fov: 45 }}>
        <color attach="background" args={['#0f172a']} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <directionalLight position={[-5, 10, -5]} intensity={0.8} castShadow />
        
        <Grid 
            infiniteGrid 
            fadeDistance={30} 
            cellColor="#334155" 
            sectionColor="#475569" 
            cellSize={1} 
            sectionSize={5} 
        />

        {/* Scene Objects */}
        <Vehicle position={[0, 0, 0]} rotation={[0, 0.4, 0]} />
        <Vehicle position={[3.5, 0, 2]} rotation={[0, -0.2, 0]} />
        
        {/* Injured Persons Markers */}
        <InjuredMarker position={[2, 0, 3]} label="Person A" severity="Critical" />
        <InjuredMarker position={[-1.5, 0, 1]} label="Person B" severity="High" />
        <InjuredMarker position={[3, 0, -2]} label="Person C" severity="Low" />

        <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2.1} />
      </Canvas>
    </div>
  );
};