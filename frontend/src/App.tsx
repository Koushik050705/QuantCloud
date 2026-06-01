

import React, { useEffect, useState } from 'react';
import './App.css';
import { API_BASE_URL } from './services/quantumAPI';
import { supabase } from './supabaseClient';
import { LogIn } from 'lucide-react';
import CircuitBuilder from './components/circuit/CircuitBuilder';
import ResultsVisualization from './components/results/ResultsVisualization';
import VoiceControl from './components/voice/VoiceControl';
import Dashboard from './components/dashboard/Dashboard';
import AIExplainer from './components/ai/AIExplainer';
import CollaborationPanel from './components/collaboration/CollaborationPanel';
import LandingPage from './components/marketing/LandingPage';

interface SimulationResult {
  result_id: string;
  status: string;
  counts: { [key: string]: number };
  probabilities: { [key: string]: number };
  shots: number;
}

interface CircuitProject {
  id: string;
  name: string;
  description: string;
  qubits: number;
  gates: number;
  gatesLayout?: string[][];
}

function App() {
  const [user, setUser] = useState<any>(null);
  const [currentCircuit, setCurrentCircuit] = useState<string[][]>([[], []]);
  const [currentCircuitId, setCurrentCircuitId] = useState<string | null>(null);
  const [currentCircuitName, setCurrentCircuitName] = useState('Interactive Circuit');
  const [results, setResults] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [showDebugDetails, setShowDebugDetails] = useState(false);
  const [smtpStatus, setSmtpStatus] = useState<string | null>(null);

  useEffect(() => {
    const initializeSession = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user ?? null);
    };
    initializeSession();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleLogin = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      alert(error.message);
    } else if (data.session?.user) {
      setUser(data.session.user);
    }
  };

  const handleSignUp = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) {
      alert(error.message);
    } else {
      alert('Registration successful. Check your email to confirm your account.');
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setResults(null);
    setCurrentCircuit([[], []]);
    setCurrentCircuitName('Interactive Circuit');
  };

  const handleCircuitChange = (updatedCircuit: string[][]) => {
    setCurrentCircuit(updatedCircuit);
  };

  const handleLoadProject = (project: CircuitProject) => {
    setCurrentCircuit(project.gatesLayout || Array(project.qubits).fill([]).map(() => []));
    setCurrentCircuitName(project.name);
    setResults(null);
  };

  const handleCircuitRun = async (circuitData: string[][]) => {
    if (!user) {
      alert('Please sign in to run quantum simulations.');
      return;
    }

    setCurrentCircuit(circuitData);
    setLoading(true);
    try {
      const payload = {
        name: currentCircuitName,
        gates: circuitData,
        num_qubits: circuitData.length,
      };

      const createResponse = await fetch(`${API_BASE_URL}/circuits/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!createResponse.ok) {
        const errData = await createResponse.json();
        throw new Error(errData.detail || 'Failed to create circuit');
      }

      const circuitObj = await createResponse.json();
      setCurrentCircuitId(circuitObj.circuit_id);
      // persist last circuit id for visualization fetch
      try { localStorage.setItem('lastCircuitId', circuitObj.circuit_id); } catch {}
      const simResponse = await fetch(`${API_BASE_URL}/circuits/simulate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          circuit_id: circuitObj.circuit_id,
          shots: 1024,
        }),
      });

      if (!simResponse.ok) {
        const errData = await simResponse.json();
        throw new Error(errData.detail || 'Failed to simulate');
      }

      const simResults = await simResponse.json();
      setResults(simResults);
    } catch (error) {
      console.error('Simulation failed:', error);
      alert('Simulation failed: ' + (error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleDebugDetails = () => setShowDebugDetails((prev) => !prev);

  const handleSmtpTest = async () => {
    if (!user?.email) {
      setSmtpStatus('Please sign in with a valid email before testing SMTP.');
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/smtp/test`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to_email: user.email }),
      });

      const payload = await res.json();
      if (!res.ok) {
        setSmtpStatus(`SMTP test failed: ${payload.detail || payload.message || 'Unknown error'}`);
      } else {
        setSmtpStatus(payload.detail || 'SMTP test succeeded.');
      }
    } catch (err) {
      console.error('SMTP test failed', err);
      setSmtpStatus('SMTP test failed: unable to reach the backend.');
    }
  };

  const parseVoiceCommand = async (command: string) => {
    const normalized = command.toLowerCase().trim();
    const runPatterns = ['run circuit', 'execute circuit', 'launch simulation', 'start simulation', 'simulate circuit', 'simulate experiment', 'run experiment'];
    const resultsPatterns = ['show results', 'view results', 'open results', 'see results', 'result panel', 'probability chart'];
    const dashboardPatterns = ['dashboard', 'go to dashboard', 'open dashboard', 'show dashboard'];
    const cloudPatterns = ['cloud labs', 'cloud lab', 'open cloud labs', 'open labs', 'research lab', 'cloud research'];
    const debugPatterns = ['debug details', 'show debug', 'toggle debug', 'developer mode', 'admin mode', 'debug mode'];
    const emailPatterns = ['test smtp', 'send test email', 'verify smtp', 'check email', 'smtp test'];

    if (runPatterns.some((phrase) => normalized.includes(phrase))) {
      const btns = Array.from(document.querySelectorAll('button')) as HTMLButtonElement[];
      const runBtn = btns.find((b) => b.innerText.toLowerCase().includes('run circuit') || b.innerText.toLowerCase().includes('simulate'));
      if (runBtn) {
        runBtn.click();
        return;
      }
    }

    if (resultsPatterns.some((phrase) => normalized.includes(phrase))) {
      const target = document.getElementById('results');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (dashboardPatterns.some((phrase) => normalized.includes(phrase))) {
      const target = document.getElementById('dashboard');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (cloudPatterns.some((phrase) => normalized.includes(phrase))) {
      const target = document.getElementById('cloud-labs');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (debugPatterns.some((phrase) => normalized.includes(phrase))) {
      handleToggleDebugDetails();
      return;
    }

    if (emailPatterns.some((phrase) => normalized.includes(phrase))) {
      await handleSmtpTest();
      return;
    }

    if (normalized.includes('help') || normalized.includes('what can i say')) {
      alert('Try voice commands like: run circuit, show results, open dashboard, toggle debug, or test smtp.');
      return;
    }

    console.log('Voice command not matched:', command);
  };

  const isLoggedIn = Boolean(user);
  const heroTitle = isLoggedIn
    ? 'Welcome back to QuantCloud'
    : 'Preview QuantCloud before you sign in';
  const heroDescription = isLoggedIn
    ? 'Launch circuits, visualize results, and collaborate with your team.'
    : 'Explore the platform features and sign in to unlock the full quantum dashboard.';

  const scrollToHero = () => {
    const target = document.getElementById('landing-hero');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="quantum-app-bg">
      <nav className="quantum-navbar">
        <div className="navbar-inner">
          <div className="nav-left">
            <div className="quantum-logo">⚛ QuantCloud</div>
          </div>

          <div className="nav-center">
            <a href="#simulations">Simulations</a>
            <a href="#quantum-ai">Quantum AI</a>
            <a href="#cloud-labs">Cloud Labs</a>
            <a href="#research-hub">Research Hub</a>
            <a href="#services">Services</a>
          </div>

          <div className="nav-right">
            <VoiceControl onCommand={parseVoiceCommand} />
            {isLoggedIn ? (
              <a href="#dashboard" className="nav-button">Dashboard</a>
            ) : (
              <button className="nav-button" onClick={scrollToHero}>
                Dashboard
              </button>
            )}
            {!isLoggedIn ? (
              <button className="icon-button" onClick={scrollToHero} aria-label="Login">
                <LogIn size={18} />
              </button>
            ) : (
              <button className="nav-button" onClick={handleSignOut}>Sign Out</button>
            )}
          </div>
        </div>
      </nav>

      <main className="quantum-main">
        {isLoggedIn && (
          <section className="quantum-hero">
            <div>
              <h1>{heroTitle}</h1>
              <p>{heroDescription}</p>
            </div>
            <div className="hero-panel">
              <div className="hero-card">
                <h3>Active Circuits</h3>
                <p>{currentCircuitName}</p>
              </div>
              <div className="hero-card">
                <h3>Simulation Status</h3>
                <p>{loading ? 'Running...' : results ? 'Ready' : 'No results yet'}</p>
              </div>
            </div>
          </section>
        )}

        {!isLoggedIn ? (
          <section>
            <LandingPage
              onLaunch={scrollToHero}
              onExplore={scrollToHero}
              onLogin={handleLogin}
              onSignUp={handleSignUp}
            />
          </section>
        ) : (
          <>
            <section id="dashboard" className="quantum-section">
              <div className="section-header">
                <div>
                  <h2>📂 Dashboard</h2>
                  <p>Quick access to saved circuits, templates, and project cards.</p>
                </div>
              </div>
              <Dashboard onOpenProject={handleLoadProject} />
            </section>

            <section id="circuit" className="quantum-section">
              <div className="section-header">
                <div>
                  <h2>🛠️ Circuit Builder</h2>
                  <p>Drag, drop, and compose circuits with a modern design system.</p>
                </div>
              </div>
              <CircuitBuilder
                initialCircuit={currentCircuit}
                onRun={handleCircuitRun}
                onCircuitChange={handleCircuitChange}
                isLoading={loading}
                isLoggedIn={isLoggedIn}
                circuitName={currentCircuitName}
              />
            </section>

            <section id="results" className="quantum-section">
              <div className="section-header">
                <div>
                  <h2>📊 Results Visualization</h2>
                  <p>Explore detailed results, probability charts, and circuit insights.</p>
                </div>
              </div>
              {smtpStatus && <div className="status-message smtp-status">{smtpStatus}</div>}
              <ResultsVisualization
                results={results}
                isLoading={loading}
                isLoggedIn={isLoggedIn}
                circuitId={currentCircuitId}
                showDebug={showDebugDetails}
                onToggleDebug={handleToggleDebugDetails}
                onRequestSmtpTest={handleSmtpTest}
              />
            </section>

            <section id="cloud-labs" className="quantum-section">
              <div className="section-header">
                <div>
                  <h2>☁️ Quantum Research Labs</h2>
                  <p>Run shared experiments, collaborate in cloud circuits, and accelerate team discovery.</p>
                </div>
              </div>
              <CollaborationPanel circuit={currentCircuit} isLoggedIn={isLoggedIn} userEmail={user?.email} />
            </section>

            <section className="quantum-section">
              <div className="section-header">
                <div>
                  <h2>🤖 AI Circuit Assistant</h2>
                  <p>Ask the AI for explanations once you have a circuit loaded.</p>
                </div>
              </div>
              <AIExplainer circuit={{ name: currentCircuitName, num_qubits: currentCircuit.length, gates: currentCircuit }} isLoggedIn={isLoggedIn} />
            </section>
          </>
        )}
      </main>

      <footer className="quantum-footer">
        <span>© 2026 QuantCloud. Quantum simulation for everyone.</span>
      </footer>
    </div>
  );
}

export default App;
