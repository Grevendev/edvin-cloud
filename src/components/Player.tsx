// src/components/Player.tsx
import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

interface PlayerProps {
  position?: [number, number, number];
}

export const Player: React.FC<PlayerProps> = ({ position = [0, 0, 0] }) => {
  const meshRef = useRef<Mesh>(null);
  const target = useRef<[number, number]>([0, 0]);

  // Lyssna på musposition
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      target.current = [e.clientX / window.innerWidth * 20 - 10, e.clientY / window.innerHeight * 20 - 10];
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  useFrame(() => {
    if (!meshRef.current) return;
    const dx = target.current[0] - meshRef.current.position.x;
    const dy = target.current[1] - meshRef.current.position.y;
    meshRef.current.position.x += dx * 0.05;
    meshRef.current.position.y += dy * 0.05;
  });

  return (
    <mesh ref={meshRef} position={[position[0], position[1], position[2]]}>
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshStandardMaterial color="cyan" />
    </mesh>
  );
};
