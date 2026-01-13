import React from 'react';

export const Header = () => {
  return (
    <header
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontSize: '24px',
        fontWeight: 'bold',
        zIndex: 10,
        pointerEvents: 'none',
      }}
    >
      Edvin Lindborg
    </header>
  );
};
