import React from 'react';

interface BlochData {
  x: number;
  y: number;
  z: number;
}

export default function BlochSphere({ data }: { data?: BlochData }) {
  if (!data) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: '#b3baff' }}>
        <p>Bloch sphere visualization coming soon...</p>
      </div>
    );
  }

  return (
    <div style={{ background: 'rgba(30,35,70,0.9)', borderRadius: '0.7rem', padding: '1.5rem', textAlign: 'center' }}>
      <h3 style={{ color: '#00e6d6', marginBottom: '1rem' }}>Bloch Sphere Representation</h3>
      <svg width="200" height="200" viewBox="0 0 200 200" style={{ margin: '0 auto' }}>
        <circle cx="100" cy="100" r="80" fill="none" stroke="#7c4dff" strokeWidth="2" />
        <line x1="100" y1="20" x2="100" y2="180" stroke="#b3baff" strokeWidth="1" strokeDasharray="5,5" />
        <line x1="20" y1="100" x2="180" y2="100" stroke="#b3baff" strokeWidth="1" strokeDasharray="5,5" />
        <circle cx="100" cy="100" r="3" fill="#00e6d6" />
        <circle cx={100 + data.x * 60} cy={100 - data.z * 60} r="4" fill="#00e6d6" />
        <line x1="100" y1="100" x2={100 + data.x * 60} y2={100 - data.z * 60} stroke="#00e6d6" strokeWidth="2" />
      </svg>
      <p style={{ color: '#b3baff', marginTop: '1rem' }}>Coordinates: x={data.x.toFixed(2)}, y={data.y.toFixed(2)}, z={data.z.toFixed(2)}</p>
    </div>
  );
}
