// src/CloudScene.tsx
import React, { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Html } from "@react-three/drei";
import gsap from "gsap";

interface Hotspot {
  position: [number, number, number];
  label: string;
}

interface CloudSceneProps {
  setActiveHotspot: (id: string) => void;
}

export const CloudScene: React.FC<CloudSceneProps> = ({ setActiveHotspot }) => {
  const tornadoGroup = useRef<THREE.Group>(new THREE.Group());
  const cloudPlanes = useRef<THREE.Mesh[]>([]);
  const lightningGroup = useRef<THREE.Group>(new THREE.Group());
  const { camera } = useThree();

  const hotspots: Hotspot[] = [
    { position: [0, 0, -20], label: "About Me" },
    { position: [0, 0, -50], label: "Projects" },
    { position: [0, 0, -80], label: "Contact" },
  ];

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    const texture = loader.load("/assets/noise.png");

    for (let i = 200; i < 400; i++) {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(500, 1000), // mer avlång form, som tornado
        new THREE.MeshLambertMaterial({
          map: texture,
          transparent: true,
          opacity: 0.2 + Math.random() * 0.7, // mer synliga
          depthWrite: false,
          color: 0xffffff,
        })
      );

      mesh.position.set(
        (Math.random() - 0.5) * 10,   // X spridning
        (Math.random() - 0.5) * 50,   // Y spridning
        -Math.random() * 100           // Z djup
      );
      mesh.rotation.z = Math.random() * Math.PI;
      cloudPlanes.current.push(mesh);
      tornadoGroup.current.add(mesh);
    }


    const box = new THREE.Box3().setFromCenterAndSize(
      new THREE.Vector3(0, 0, -50),
      new THREE.Vector3(20, 100, 80) // samma som tornado
    );


    for (let i = 0; i < 60; i++) {
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 8, 8),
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
          opacity: 0.2 + Math.random() * 0.4,
          duration: 0.05,
          yoyo: true,
          repeat: 1,
          delay: Math.random() * 3,
          onComplete: blink,
        });
      };
      blink();
    }

    tornadoGroup.current.add(lightningGroup.current);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      camera.position.z = 20 - window.scrollY / 5;
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [camera]);

  useFrame(() => {
    cloudPlanes.current.forEach((plane, i) => {
      plane.rotation.z += 0.0005; // långsam rotation
      plane.position.x += 0.001 * Math.sin(Date.now() * 0.001 + i); // subtil vind
      plane.position.y += 0.001 * Math.cos(Date.now() * 0.001 + i);
    });
  });


  return (
    <group ref={tornadoGroup}>
      <fog attach="fog" args={["#000010", 1, 1000]} />
      <ambientLight intensity={0.7} color="#63656a" />
      <directionalLight intensity={0.5} position={[10, 30, 10]} />


      {hotspots.map((h, i) => (
        <mesh key={i} position={h.position} onClick={() => setActiveHotspot(h.label)}>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshStandardMaterial color="#111" emissive="#616569" emissiveIntensity={0.6} />
          <Html distanceFactor={10}>
            <div style={{
              width: "100px",
              height: "700px",
              borderRadius: "100%",
              background: "#111",
              border: "3px solid #808487",
              cursor: "pointer"
            }} />
          </Html>
        </mesh>
      ))}
    </group>
  );
};
