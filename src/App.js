import React from 'react';
import { useState } from 'react';

function App() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      style={{
        padding: '15px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: '#008080',
        color: 'white',
      }}
    >
      <h2>My Portfolio</h2>

      <button
        onClick={() => setOpen(!open)}
        style={{
          fontSize: '22px',
          background: 'none',
          color: 'white',
          border: 'none',
        }}
      >
        ☰
      </button>

      <ul
        style={{
          listStyle: 'none',
          padding: 0,
          margin: 0,
          display: open ? 'block' : 'none',
        }}
      >
        <li style={{ margin: '10px 0' }}>Home</li>
        <li style={{ margin: '10px 0' }}>Projects</li>
        <li style={{ margin: '10px 0' }}>Contact</li>
      </ul>
    </nav>
  );
}

export default App;
