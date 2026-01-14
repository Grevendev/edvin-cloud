import React from 'react';

interface FooterProps {
  setActiveHotspot: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveHotspot }) => {
  return (
    <footer
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '60px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '20px',
        color: '#fff',
        zIndex: 10,
      }}
    >
      <button
        style={footerButtonStyle}
        onClick={() => setActiveHotspot('About Me')}
      >
        About Me
      </button>
      <button
        style={footerButtonStyle}
        onClick={() => setActiveHotspot('Projects')}
      >
        Projects
      </button>
      <button
        style={footerButtonStyle}
        onClick={() => setActiveHotspot('Contact')}
      >
        Contact
      </button>
    </footer>
  );
};

const footerButtonStyle: React.CSSProperties = {
  background: 'rgba(13, 19, 33, 0.7)',
  color: '#606a71',
  border: '1px solid #6f7579',
  borderRadius: '8px',
  padding: '6px 12px',
  cursor: 'pointer',
  fontWeight: 'bold',
};
