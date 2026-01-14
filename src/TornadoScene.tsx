import React, { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Cloud, Html } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";

interface Hotspot {
  position: [number, number, number];
  label: string;
}

interface TornadoSceneProps {
  setActiveHotspot: (id: string) => void;
}

export const TornadoScene: React.FC<TornadoSceneProps> = ({ setActiveHotspot }) => {
  const tornadoRef = useRef<THREE.Group>(null);
  const lightningGroup = useRef<THREE.Group>(new THREE.Group());
  const { camera } = useThree();

  const hotspots: Hotspot[] = [
    { position: [1, 5, -20], label: "About Me" },
    { position: [1, -5, -50], label: "Projects" },
    { position: [1, 2, -80], label: "Contact" },
  ];

  // Blixtrar
  useEffect(() => {
    const box = new THREE.Box3().setFromCenterAndSize(
      new THREE.Vector3(0, 0, -50),
      new THREE.Vector3(20, 60, 100)
    );

    for (let i = 0; i < 50; i++) {
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0x88ccff, transparent: true, opacity: 0 })
      );

      sphere.position.set(
        box.min.x + Math.random() * box.getSize(new THREE.Vector3()).x,
        box.min.y + Math.random() * box.getSize(new THREE.Vector3()).y,
        box.min.z + Math.random() * box.getSize(new THREE.Vector3()).z
      );

      lightningGroup.current.add(sphere);

      const blink = () => {
        gsap.to(sphere.material, {
          opacity: 0.2 + Math.random() * 0.5,
          duration: 0.05,
          yoyo: true,
          repeat: 1,
          delay: Math.random() * 5,
          onComplete: blink,
        });
      };
      blink();
    }
  }, []);

  // Scroll → kameran dyker in i tornado
  useEffect(() => {
    const onScroll = () => {
      camera.position.z = 60 - window.scrollY / 5;
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [camera]);

  useFrame(() => {
    if (tornadoRef.current) {
      tornadoRef.current.rotation.y += 0.001; // Subtil rotation
      tornadoRef.current.position.y = Math.sin(Date.now() * 0.001) * 0.4;
    }
  });

  return (
    <group ref={tornadoRef}>
      <fog attach="fog" args={["#000010", 5, 200]} />
      <ambientLight intensity={0.7} color="#747d93" />
      <directionalLight intensity={0.5} position={[10, 50, 20]} />

      {/* Moln-lager */}
      <Cloud position={[0, 0, -20]} opacity={0.4} speed={0.01} width={20} depth={20} segments={50} color="#a1a1af" />
      <Cloud position={[0, 10, -40]} opacity={0.35} speed={0.01} width={18} depth={18} segments={40} color="#a1a1af" />
      <Cloud position={[0, -10, -60]} opacity={0.3} speed={0.01} width={15} depth={15} segments={35} color="#a1a1af" />

      <group ref={lightningGroup} />

      {/* Hotspots */}
      {hotspots.map((h, i) => (
        <mesh key={i} position={h.position} onClick={() => setActiveHotspot(h.label)}>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshStandardMaterial color="#111" emissive="#5f6d77" emissiveIntensity={0.6} />
          <Html distanceFactor={10}>
            <div style={{
              width: "24px",
              height: "24px",
              borderRadius: "50%",
              background: "#111",
              border: "3px solid #374249",
              cursor: "pointer"
            }} />
          </Html>
        </mesh>
      ))}
    </group>
  );
};
