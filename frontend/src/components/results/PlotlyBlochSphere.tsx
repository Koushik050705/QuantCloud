import React from 'react';
import Plot from 'react-plotly.js';

interface BlochData {
  x: number;
  y: number;
  z: number;
}

interface PlotlyBlochSphereProps {
  data?: BlochData;
}

const generateSphere = (resolution = 30) => {
  const x: number[][] = [];
  const y: number[][] = [];
  const z: number[][] = [];
  for (let i = 0; i <= resolution; i += 1) {
    const lat = (Math.PI * i) / resolution;
    const xRow: number[] = [];
    const yRow: number[] = [];
    const zRow: number[] = [];
    for (let j = 0; j <= resolution; j += 1) {
      const lon = (2 * Math.PI * j) / resolution;
      xRow.push(Math.sin(lat) * Math.cos(lon));
      yRow.push(Math.sin(lat) * Math.sin(lon));
      zRow.push(Math.cos(lat));
    }
    x.push(xRow);
    y.push(yRow);
    z.push(zRow);
  }
  return { x, y, z };
};

export default function PlotlyBlochSphere({ data }: PlotlyBlochSphereProps) {
  if (!data) {
    return (
      <div style={{ minWidth: 320, padding: '1.5rem', background: 'rgba(20,24,50,0.9)', borderRadius: '1rem', color: '#b3baff' }}>
        <h4>Bloch sphere placeholder</h4>
        <p>Run a simulation to display a 3D Bloch sphere for each qubit.</p>
      </div>
    );
  }

  const sphere = generateSphere(40);
  const arrow = {
    x: [0, data.x],
    y: [0, data.y],
    z: [0, data.z],
  };

  return (
    <div style={{ width: 360, minWidth: 360, background: 'rgba(10, 14, 32, 0.95)', borderRadius: '1rem', padding: '1rem' }}>
      <h4 style={{ color: '#00e6d6', marginBottom: '0.75rem' }}>Bloch sphere</h4>
      <Plot
        data={[
          {
            type: 'surface',
            x: sphere.x,
            y: sphere.y,
            z: sphere.z,
            opacity: 0.2,
            showscale: false,
            hoverinfo: 'none',
            colorscale: [[0, 'rgba(124,77,255,0.1)'], [1, 'rgba(124,77,255,0.1)']],
          } as any,
          {
            type: 'scatter3d',
            mode: 'lines+markers',
            x: arrow.x,
            y: arrow.y,
            z: arrow.z,
            line: { color: '#00e6d6', width: 5 },
            marker: { size: 4, color: '#00e6d6' },
            hoverinfo: 'none',
          },
          {
            type: 'scatter3d',
            mode: 'markers',
            x: [data.x],
            y: [data.y],
            z: [data.z],
            marker: { size: 6, color: '#ffbf00' },
            name: 'State vector',
          },
        ] as any}
        layout={{
          margin: { t: 10, l: 0, r: 0, b: 0 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
          scene: {
            aspectmode: 'cube',
            xaxis: { visible: false },
            yaxis: { visible: false },
            zaxis: { visible: false },
            camera: { eye: { x: 1.6, y: 1.6, z: 1.6 } },
          },
        }}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: '100%', height: '320px' }}
      />
      <p style={{ color: '#b3baff', marginTop: '0.75rem' }}>
        x: {data.x.toFixed(2)}, y: {data.y.toFixed(2)}, z: {data.z.toFixed(2)}
      </p>
    </div>
  );
}
