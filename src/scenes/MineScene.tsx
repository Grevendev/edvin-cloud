import { Canvas } from '@react-three/fiber';
import { OrbitControls, Plane, Stars } from '@react-three/drei';
import { Player } from '../components/Player';
import { Door } from '../components/Door';
import InfoPanel from '../ui/InfoPanel';
import { useState } from 'react';

export default function MineScene() {
  const [activeDoor, setActiveDoor] = useState<{ name: string; } | null>(null);

  return (
    <>
      <Canvas camera={{ position: [0, 5, 20], fov: 60 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[0, 10, 0]} intensity={0.6} color="orange" />
        <Stars radius={30} depth={50} count={2000} factor={4} saturation={0} fade />
        <Plane args={[50, 50]} rotation={[-Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#333" />
        </Plane>

        <Player position={[0, 0, 0]} />
        <Door position={[5, 0, -5]} name="About Me" />
        <Door position={[-5, 0, -10]} name="Projects" />
        <Door position={[0, 0, -15]} name="Contact" />

        <OrbitControls enableZoom={false} />
      </Canvas>

      {activeDoor && <InfoPanel door={activeDoor} onClose={() => setActiveDoor(null)} />}
    </>
  );
}
