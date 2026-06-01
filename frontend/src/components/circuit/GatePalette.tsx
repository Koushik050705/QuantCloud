import React from 'react';
import DraggableGate from './DraggableGate';

const gates = [
  { type: 'H', label: 'Hadamard' },
  { type: 'X', label: 'Pauli-X' },
  { type: 'CNOT', label: 'CNOT' },
  { type: 'Z', label: 'Z Gate' },
];

export default function GatePalette() {
  return (
    <div className="gate-palette">
      <h3>Gates</h3>
      <div className="gate-list">
        {gates.map(gate => (
          <DraggableGate key={gate.type} type={gate.type} label={gate.label} />
        ))}
      </div>
    </div>
  );
}
