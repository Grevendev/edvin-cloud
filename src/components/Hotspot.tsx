import React from 'react';
import { Html } from '@react-three/drei';

interface HotspotProps {
  position: [number, number, number];
  label: string;
  onClick: () => void;
}

export const Hotspot: React.FC<HotspotProps> = ({ position, label, onClick }) => {
  return (
    <mesh position={position} onClick={onClick}>
      <sphereGeometry args={[0.2, 16, 16]} />

      <meshStandardMaterial color="#cfe0ff" />
      <Html distanceFactor={10}>
        <div style={{ color: '#fff', cursor: 'pointer' }}>{label}</div>
      </Html>
    </mesh>
  );
};
