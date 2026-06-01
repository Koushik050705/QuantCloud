import React, { useState } from 'react';

interface CircuitProject {
  id: string;
  name: string;
  created_at: string;
  last_modified: string;
  qubits: number;
  gates: number;
  description: string;
  gatesLayout?: string[][];
}

interface DashboardProps {
  onOpenProject?: (project: CircuitProject) => void;
}

export default function Dashboard({ onOpenProject }: DashboardProps) {
  const [projects, setProjects] = useState<CircuitProject[]>([
    {
      id: '1',
      name: 'Bell State Circuit',
      created_at: '2026-05-18',
      last_modified: '2026-05-19',
      qubits: 2,
      gates: 2,
      description: 'Entangle two qubits to produce a Bell pair.',
      gatesLayout: [['H', 'CNOT'], []],
    },
    {
      id: '2',
      name: 'GHZ State',
      created_at: '2026-05-17',
      last_modified: '2026-05-18',
      qubits: 3,
      gates: 3,
      description: 'Create a GHZ entangled state across three qubits.',
      gatesLayout: [['H', 'CNOT'], ['CNOT'], []],
    },
    {
      id: '3',
      name: 'Superposition Demo',
      created_at: '2026-05-20',
      last_modified: '2026-05-20',
      qubits: 1,
      gates: 1,
      description: 'Demonstrate a single-qubit superposition state.',
      gatesLayout: [['H']],
    },
    {
      id: '4',
      name: 'Phase Kickback',
      created_at: '2026-05-20',
      last_modified: '2026-05-20',
      qubits: 2,
      gates: 3,
      description: 'Use a controlled gate to explore phase kickback.',
      gatesLayout: [['H'], ['CNOT']],
    },
  ]);

  const [newProjectName, setNewProjectName] = useState('');

  const handleCreateProject = () => {
    if (!newProjectName.trim()) return;

    const newProject: CircuitProject = {
      id: `project_${Date.now()}`,
      name: newProjectName,
      created_at: new Date().toISOString().split('T')[0],
      last_modified: new Date().toISOString().split('T')[0],
      qubits: 2,
      gates: 0,
      description: 'Custom circuit created by the user.',
      gatesLayout: [[], []],
    };

    setProjects([...projects, newProject]);
    setNewProjectName('');
  };

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h3>Your circuit library</h3>
          <p>Select a circuit template or create a new project to get started.</p>
        </div>
        <div className="dashboard-controls">
          <input
            type="text"
            placeholder="New project name"
            value={newProjectName}
            onChange={(e) => setNewProjectName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleCreateProject()}
          />
          <button onClick={handleCreateProject} disabled={!newProjectName.trim()}>
            Create Project
          </button>
        </div>
      </div>

      <div className="dashboard-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-meta">
              <span className="project-chip">{project.qubits} qubits</span>
              <span className="project-chip">{project.gates} gates</span>
            </div>
            <h3>{project.name}</h3>
            <p className="project-desc">{project.description}</p>
            <div className="project-footer">
              <button
                className="project-button"
                onClick={() => onOpenProject?.(project)}
                disabled={!onOpenProject}
              >
                Open
              </button>
              <button className="project-delete" onClick={() => handleDeleteProject(project.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
