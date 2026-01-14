import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { TornadoScene } from "./TornadoScene";
import { InfoPanel } from "./InfoPanel";
import "./App.css";

export const App: React.FC = () => {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  return (
    <div className="app">
      <header className="header">Edvin Lindborg</header>

      <Canvas
        camera={{ position: [0, 25, 60], fov: 50 }}
        style={{ background: "#000010" }}
      >
        <TornadoScene setActiveHotspot={setActiveHotspot} />
      </Canvas>

      <InfoPanel hotspot={activeHotspot} />

      <footer className="footer">
        <button onClick={() => window.scrollTo({ top: 0 })}>Top</button>
        <button onClick={() => window.scrollTo({ top: 600 })}>Projects</button>
        <button onClick={() => window.scrollTo({ top: 1200 })}>Contact</button>
      </footer>
    </div>
  );
};

export default App;
