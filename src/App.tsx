import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { CloudScene } from './components/CloudScene';
import { InfoPanel } from './components/InfoPanel';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

function App() {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  const closePanel = () => setActiveHotspot(null);

  return (
    <div style={{ height: '100vh', width: '100vw', overflow: 'hidden', backgroundColor: '#000' }}>
      <Header />
      <Canvas camera={{ position: [0, 0, 12], fov: 55 }}>
        <CloudScene setActiveHotspot={setActiveHotspot} />
      </Canvas>
      {activeHotspot && <InfoPanel hotspot={activeHotspot} onClose={closePanel} />}
      <Footer setActiveHotspot={setActiveHotspot} />
    </div>
  );
}

export default App;
