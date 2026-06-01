
import React, { useEffect, useState } from 'react';

interface CircuitBuilderProps {
  initialCircuit?: string[][];
  onRun?: (circuit: string[][]) => void;
  onCircuitChange?: (circuit: string[][]) => void;
  isLoading?: boolean;
  isLoggedIn?: boolean;
  circuitName?: string;
}

export default function CircuitBuilder({
  initialCircuit,
  onRun,
  onCircuitChange,
  isLoading = false,
  isLoggedIn = false,
  circuitName = 'Interactive Circuit',
}: CircuitBuilderProps) {
  const [qubits, setQubits] = useState(2);
  const [circuit, setCircuit] = useState<string[][]>(initialCircuit || [[], []]);
  const [draggedGate, setDraggedGate] = useState<string | null>(null);
  const [selectedQubit, setSelectedQubit] = useState(0);
  const [dragOverQubit, setDragOverQubit] = useState<number | null>(null);

  useEffect(() => {
    if (initialCircuit) {
      setCircuit(initialCircuit);
      setQubits(initialCircuit.length);
      setSelectedQubit(0);
    }
  }, [initialCircuit]);

  useEffect(() => {
    setCircuit((current) => {
      if (qubits > current.length) {
        return [...current, ...Array(qubits - current.length).fill([]).map(() => [])];
      } else if (qubits < current.length) {
        return current.slice(0, qubits);
      }
      return current;
    });
  }, [qubits]);

  const updateCircuit = (nextCircuit: string[][]) => {
    setCircuit(nextCircuit);
    onCircuitChange?.(nextCircuit);
  };

  const setQubitGates = (q: number, gates: string[]) => {
    updateCircuit(circuit.map((row, i) => (i === q ? gates : row)));
  };

  const addGateToQubit = (qubitIdx: number, gateName: string) => {
    setQubitGates(qubitIdx, [...circuit[qubitIdx], gateName]);
  };

  const removeGateFromQubit = (qubitIdx: number, gateIdx: number) => {
    setQubitGates(qubitIdx, circuit[qubitIdx].filter((_, i) => i !== gateIdx));
  };

  const clearCircuit = () => {
    updateCircuit(Array(qubits).fill([]).map(() => []));
  };

  const handleRun = () => {
    if (!isLoggedIn) {
      alert('Please log in to run a circuit.');
      return;
    }
    if (onRun) {
      onRun(circuit);
    }
  };

  const templates = [
    {
      name: 'Bell Pair',
      qubits: 2,
      circuit: [['H', 'CNOT'], []],
    },
    {
      name: 'Research Lab Node',
      qubits: 3,
      circuit: [['H', 'CNOT'], [], ['SWAP']],
    },
    {
      name: 'Superposition Array',
      qubits: 3,
      circuit: [['H'], ['H', 'S'], ['H', 'T']],
    },
  ];

  const loadTemplate = (template: { name: string; qubits: number; circuit: string[][] }) => {
    setQubits(template.qubits);
    updateCircuit(template.circuit);
    setSelectedQubit(0);
  };

  const gates = [
    { name: 'H', label: 'Hadamard' },
    { name: 'X', label: 'Pauli-X' },
    { name: 'Y', label: 'Pauli-Y' },
    { name: 'Z', label: 'Pauli-Z' },
    { name: 'S', label: 'Phase-S' },
    { name: 'T', label: 'Phase-T' },
    { name: 'SWAP', label: 'Swap' },
    { name: 'CNOT', label: 'CNOT' },
  ];

  return (
    <div className="circuit-builder">
      <div className="circuit-controls">
        <div className="circuit-meta">
          <button onClick={() => setQubits((q) => Math.max(1, q - 1))} disabled={isLoading}>-</button>
          <span>{qubits} Qubits</span>
          <button onClick={() => setQubits((q) => q + 1)} disabled={isLoading}>+</button>
          <span className="selected-qubit">Selected: Q{selectedQubit}</span>
        </div>
        <div className="circuit-actions">
          <button onClick={clearCircuit} disabled={isLoading}>Clear</button>
          <button onClick={handleRun} disabled={isLoading}>{isLoading ? 'Simulating...' : 'Run Circuit ▶'}</button>
        </div>
      </div>
      <div className="circuit-area">
        <div className="gate-palette">
          <h4>Gate Library</h4>
          <p className="palette-hint">Drag a gate or click to add it to the selected qubit.</p>
          <div className="template-panel">
            <h4>Quantum Templates</h4>
            <div className="template-grid">
              {templates.map((template) => (
                <button
                  key={template.name}
                  type="button"
                  className="template-button"
                  onClick={() => loadTemplate(template)}
                >
                  {template.name}
                </button>
              ))}
            </div>
          </div>
          {gates.map((gate) => (
            <div
              key={gate.name}
              className="gate-item"
              draggable
              onDragStart={() => setDraggedGate(gate.name)}
              onDragEnd={() => setDraggedGate(null)}
              onClick={() => addGateToQubit(selectedQubit, gate.name)}
            >
              <span className="gate-name">{gate.name}</span>
              <span className="gate-label">{gate.label}</span>
            </div>
          ))}
        </div>

        <div className="qubit-area">
          {circuit.map((gatesOnQubit, index) => (
            <div
              key={index}
              className={`qubit-row ${selectedQubit === index ? 'selected-row' : ''}`}
              onClick={() => setSelectedQubit(index)}
            >
              <div className="qubit-label">Q{index}</div>
              <div
                className={`gate-dropzone ${dragOverQubit === index ? 'active' : ''}`}
                onDragOver={(e) => e.preventDefault()}
                onDragEnter={() => setDragOverQubit(index)}
                onDragLeave={() => setDragOverQubit(null)}
                onDrop={() => {
                  if (draggedGate) {
                    addGateToQubit(index, draggedGate);
                    setDraggedGate(null);
                  }
                  setDragOverQubit(null);
                }}
              >
                {gatesOnQubit.length === 0 ? (
                  <span className="drop-hint">Drop a gate here</span>
                ) : (
                  <div className="gate-flow">
                    {gatesOnQubit.map((gate, gateIdx) => (
                      <div
                        key={gateIdx}
                        className="gate-box"
                        onClick={() => removeGateFromQubit(index, gateIdx)}
                        title="Click to remove"
                      >
                        {gate}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="builder-footer">
        <p>Current circuit: <strong>{circuitName}</strong></p>
      </div>
    </div>
  );
}
