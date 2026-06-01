import React from 'react';
import GateDropZone from './GateDropZone';

export default function QubitRow({ index, gates, setGates }: { index: number, gates: string[], setGates: (g: string[]) => void }) {
  const handleDrop = (gate: { type: string }) => {
    setGates([...gates, gate.type]);
  };

  return (
    <div className="qubit-row">
      <span className="qubit-label">q[{index}]</span>
      <div className="qubit-gates">
        <GateDropZone onDrop={handleDrop}>
          {gates.map((g, i) => (
            <span key={i} className="gate-item" style={{ fontSize: '1.1em', padding: '0.2em 0.7em', background: '#222a', marginRight: '0.3em' }}>{g}</span>
          ))}
        </GateDropZone>
      </div>
    </div>
  );
}
