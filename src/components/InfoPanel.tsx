import React from 'react';
import { motion } from 'framer-motion';

interface InfoPanelProps {
  hotspot: string;
  onClose: () => void;
}

export const InfoPanel: React.FC<InfoPanelProps> = ({ hotspot, onClose }) => {
  const contentMap: Record<string, string> = {
    'About Me':
      "Hi! I'm a software developer focusing on .NET and AI. I love building intelligent applications.",
    'Projects':
      'Here you can explore my projects, from web apps to AI experiments.',
    'Contact':
      'You can reach me via email or phone. Let’s create something amazing together!',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      style={{
        position: 'absolute',
        top: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '400px',
        padding: '20px',
        background: 'rgba(13,19,33,0.9)',
        color: '#fff',
        border: '1px solid #4db8ff',
        borderRadius: '12px',
        zIndex: 20,
        textAlign: 'center',
      }}
    >
      <h2>{hotspot}</h2>
      <p>{contentMap[hotspot]}</p>
      <button
        onClick={onClose}
        style={{
          marginTop: '15px',
          padding: '6px 12px',
          background: '#0d1321',
          color: '#4db8ff',
          border: '1px solid #4db8ff',
          borderRadius: '6px',
          cursor: 'pointer',
        }}
      >
        Close
      </button>
    </motion.div>
  );
};
