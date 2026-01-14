// src/ui/InfoPanel.tsx
import React from 'react';

interface InfoPanelProps {
  door: { name: string; };
  onClose: () => void;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ door, onClose }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
        padding: '20px',
        backgroundColor: 'rgba(0,0,0,0.8)',
        color: 'white',
        borderRadius: '8px',
        zIndex: 100,
      }}
    >
      <h2>{door.name}</h2>
      <p>This is some information about {door.name}.</p>
      <button onClick={onClose}>Close</button>
    </div>
  );
};

export default InfoPanel;
