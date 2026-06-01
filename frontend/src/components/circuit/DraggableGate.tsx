import React from 'react';
import { useDrag } from 'react-dnd';

export const GATE_TYPE = 'GATE';

export default function DraggableGate({ type, label }: { type: string; label: string }) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: GATE_TYPE,
    item: { type },
    collect: (monitor: any) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag as any}
      className="gate-item"
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      {type} <span className="gate-label">({label})</span>
    </div>
  );
}
