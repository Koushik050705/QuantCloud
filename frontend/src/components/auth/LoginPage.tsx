import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (email: string, password: string) => Promise<void>;
  onSignUp: (email: string, password: string) => Promise<void>;
  loading: boolean;
  errorMessage?: string;
}

const featureCards = [
  {
    title: 'Smart Circuit Builder',
    description: 'Drag-and-drop gates, add qubits, and build quantum circuits visually.',
    icon: '🧩',
  },
  {
    title: 'Quantum Simulation',
    description: 'Run circuits on the cloud simulator and inspect probability results.',
    icon: '⚡',
  },
  {
    title: 'AI Explanations',
    description: 'Get intelligent summaries and gate-level reasoning for your circuit.',
    icon: '🤖',
  },
  {
    title: 'Collaboration',
    description: 'Share circuits by email and collaborate with your team.',
    icon: '🤝',
  },
];

const sampleCircuits = [
  {
    title: 'Bell State',
    subtitle: '2 qubits • Entanglement',
    description: 'A classic entangled pair used for teleportation and quantum protocols.',
  },
  {
    title: 'GHZ State',
    subtitle: '3 qubits • Multi-qubit entanglement',
    description: 'Create a GHZ state to explore multi-qubit quantum correlations.',
  },
  {
    title: 'Superposition Demo',
    subtitle: '1 qubit • Hadamard',
    description: 'See superposition with a single hadamard gate on one qubit.',
  },
  {
    title: 'Phase Kickback',
    subtitle: '2 qubits • Phase circuit',
    description: 'Preview phase-based quantum logic for advanced algorithms.',
  },
];

export default function LoginPage({ onLogin, onSignUp, loading, errorMessage }: LoginPageProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async () => {
    if (!email || !password) {
      return;
    }
    if (mode === 'signin') {
      await onLogin(email, password);
    } else {
      await onSignUp(email, password);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-hero-card">
        <div>
          <h1>QuantCloud</h1>
          <p>Welcome to the quantum developer dashboard. Explore circuits, simulations, AI insights, and collaboration tools — then sign in to unlock the full experience.</p>
        </div>
        <div className="auth-hero-stats">
          <div>
            <span>120+</span>
            <p>Quantum templates</p>
          </div>
          <div>
            <span>4</span>
            <p>Powered modules</p>
          </div>
          <div>
            <span>1</span>
            <p>Unified cloud console</p>
          </div>
        </div>
      </div>

      <div className="auth-grid">
        <div className="auth-card">
          <div className="auth-card-header">
            <h2>{mode === 'signin' ? 'Sign In' : 'Create Account'}</h2>
            <div className="auth-toggle">
              <button className={mode === 'signin' ? 'active' : ''} onClick={() => setMode('signin')}>Sign In</button>
              <button className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>Register</button>
            </div>
          </div>
          <div className="auth-form">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            {errorMessage && <p className="auth-error">{errorMessage}</p>}
            <button className="primary-button" onClick={handleSubmit} disabled={loading || !email || !password}>
              {loading ? 'Processing...' : mode === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          </div>
        </div>

        <div className="preview-card">
          <h3>QuantCloud Preview</h3>
          <p>Browse the platform and preview the full feature set before login. When you sign in, these tools become interactive and available as cards.</p>
          <div className="feature-grid">
            {featureCards.map((card) => (
              <div key={card.title} className="feature-card disabled-card">
                <span className="feature-icon">{card.icon}</span>
                <h4>{card.title}</h4>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="preview-section">
        <h2>Preview Circuits</h2>
        <div className="sample-grid">
          {sampleCircuits.map((sample) => (
            <div key={sample.title} className="sample-card">
              <span className="sample-label">Preview only</span>
              <h4>{sample.title}</h4>
              <p>{sample.subtitle}</p>
              <p className="sample-description">{sample.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
