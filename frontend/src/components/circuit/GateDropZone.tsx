import React from 'react';
import { useDrop } from 'react-dnd';
import { GATE_TYPE } from './DraggableGate';

export default function GateDropZone({ onDrop, children }: { onDrop: (gate: any) => void; children?: React.ReactNode }) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: GATE_TYPE,
    drop: (item: any) => onDrop(item),
    collect: (monitor: any) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop as any}
      className="gate-dropzone"
      style={{ background: isOver ? '#00e6d655' : 'transparent' }}
    >
      {children}
    </div>
  );
}
