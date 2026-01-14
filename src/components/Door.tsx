// src/components/Door.tsx
import { useRef } from 'react';
import { Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

interface DoorProps {
  position: [number, number, number];
  name: string;
}

export const Door: React.FC<DoorProps> = ({ position, name }) => {
  const meshRef = useRef<Mesh>(null);

  // Enkel pulserande animation
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.scale.y = 1 + Math.sin(clock.getElapsedTime() * 2) * 0.2;
      meshRef.current.scale.x = 1 + Math.sin(clock.getElapsedTime() * 2) * 0.2;
    }
  });

  const handleClick = () => {
    alert(`You clicked on: ${name}`);
  };

  return (
    <mesh ref={meshRef} position={position} onClick={handleClick}>
      <boxGeometry args={[1, 2, 0.5]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
};
