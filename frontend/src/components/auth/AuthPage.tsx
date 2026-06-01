import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Brain, 
  Cpu, 
  Globe, 
  Mic 
} from 'lucide-react';

interface AuthPageProps {
  onLogin?: (email: string, password: string) => void;
  onSignUp?: (email: string, password: string) => void;
}

export default function AuthPage({ 
  onLogin = () => {}, 
  onSignUp = () => {} 
}: AuthPageProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    // Generate animated particles
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));
    setParticles(newParticles);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp) {
      if (password === confirmPassword) {
        console.log('Sign Up:', { email, password });
        onSignUp(email, password);
      } else {
        alert('Passwords do not match');
      }
    } else {
      console.log('Sign In:', { email, password });
      onLogin(email, password);
    }
  };

  const features = [
    {
      icon: Zap,
      title: 'Visual Circuit Builder',
      desc: 'Drag-and-click gate editor with qubit wires',
      color: '#00e5ff',
    },
    {
      icon: Cpu,
      title: 'Qiskit Simulation Engine',
      desc: 'Real quantum backend powered by Qiskit Aer',
      color: '#7c3aed',
    },
    {
      icon: Brain,
      title: 'AI Assistant',
      desc: 'Claude-powered chat explains gates and debugs circuits',
      color: '#00e5ff',
    },
    {
      icon: Globe,
      title: 'Bloch Sphere Visualizer',
      desc: 'Live 3D state visualization',
      color: '#7c3aed',
    },
    {
      icon: Mic,
      title: 'Voice Control',
      desc: 'Place gates and run simulations by voice',
      color: '#00e5ff',
    },
  ];

  return (
    <div style={styles.container}>
      {/* Animated particle background */}
      <div style={styles.particleContainer}>
        {particles.map((p) => (
          <div
            key={p.id}
            style={{
              ...styles.particle,
              left: `${p.x}%`,
              top: `${p.y}%`,
              animation: `float ${4 + p.id % 3}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); opacity: 0.3; }
          50% { transform: translateY(-20px); opacity: 0.7; }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 10px rgba(0, 229, 255, 0.3); }
          50% { box-shadow: 0 0 20px rgba(0, 229, 255, 0.6); }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      {/* Main content */}
      <div style={styles.content}>
        {/* Left panel - Features */}
        <div style={styles.leftPanel}>
          <h1 style={styles.logo}>⟨ψ| QuantCloud</h1>
          <p style={styles.tagline}>Power your quantum journey</p>

          <div style={styles.featuresList}>
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  style={{
                    ...styles.featureCard,
                    borderLeftColor: feature.color,
                    borderLeftWidth: '4px',
                    borderLeftStyle: 'solid',
                  }}
                >
                  <div style={styles.featureIconWrapper}>
                    <Icon size={24} color={feature.color} />
                  </div>
                  <div>
                    <h3 style={styles.featureTitle}>{feature.title}</h3>
                    <p style={styles.featureDesc}>{feature.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right panel - Auth */}
        <div style={styles.rightPanel}>
          <div style={styles.authCard}>
            <h2 style={styles.authTitle}>Welcome to QuantCloud</h2>

            {/* Tabs */}
            <div style={styles.tabContainer}>
              <button
                onClick={() => setIsSignUp(false)}
                style={{
                  ...styles.tab,
                  borderBottomColor: !isSignUp ? '#00e5ff' : 'transparent',
                  color: !isSignUp ? '#00e5ff' : '#8b9dc3',
                }}
              >
                Sign In
              </button>
              <button
                onClick={() => setIsSignUp(true)}
                style={{
                  ...styles.tab,
                  borderBottomColor: isSignUp ? '#00e5ff' : 'transparent',
                  color: isSignUp ? '#00e5ff' : '#8b9dc3',
                }}
              >
                Sign Up
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  style={styles.input}
                  required
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  style={styles.input}
                  required
                />
              </div>

              {isSignUp && (
                <div style={styles.formGroup}>
                  <label style={styles.label}>Confirm Password</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm password"
                    style={styles.input}
                    required
                  />
                </div>
              )}

              <button type="submit" style={styles.ctaButton}>
                {isSignUp ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            {!isSignUp && (
              <a href="#" style={styles.forgotLink} onClick={(e) => { e.preventDefault(); alert('Password reset coming soon'); }}>
                Forgot password?
              </a>
            )}

            <div style={styles.divider} />

            <p style={styles.termsText}>
              By continuing, you agree to our{' '}
              <a href="#" style={styles.termsLink}>
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" style={styles.termsLink}>
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    width: '100vw',
    minHeight: '72vh',
    background: '#050a14',
    overflow: 'hidden',
    position: 'relative',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  particleContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  particle: {
    position: 'absolute',
    width: '2px',
    height: '2px',
    borderRadius: '50%',
    background: '#00e5ff',
    opacity: 0.3,
  },
  content: {
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    height: '100%',
    gap: '0',
  },
  leftPanel: {
    flex: '0 0 60%',
    padding: '4rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    borderRight: '1px solid #1e3a5f',
  },
  rightPanel: {
    flex: '0 0 40%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
  },
  logo: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#00e5ff',
    marginBottom: '0.5rem',
    fontFamily: 'monospace',
  },
  tagline: {
    fontSize: '1rem',
    color: '#8b9dc3',
    marginBottom: '3rem',
  },
  featuresList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  featureCard: {
    display: 'flex',
    gap: '1rem',
    padding: '1.25rem',
    borderRadius: '0.5rem',
    background: 'rgba(15, 31, 56, 0.5)',
    backdropFilter: 'blur(4px)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  featureIconWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '40px',
  },
  featureTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#e5f2ff',
    marginBottom: '0.25rem',
  },
  featureDesc: {
    fontSize: '0.875rem',
    color: '#8b9dc3',
    lineHeight: '1.4',
  },
  authCard: {
    width: '100%',
    maxWidth: '380px',
    padding: '2rem',
    background: '#0f1f38',
    borderRadius: '0.75rem',
    border: '1px solid #1e3a5f',
    backdropFilter: 'blur(8px)',
  },
  authTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#e5f2ff',
    marginBottom: '1.5rem',
    textAlign: 'center',
  },
  tabContainer: {
    display: 'flex',
    gap: '0',
    borderBottom: '1px solid #1e3a5f',
    marginBottom: '1.5rem',
  },
  tab: {
    flex: 1,
    padding: '0.75rem',
    border: 'none',
    background: 'transparent',
    color: '#8b9dc3',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    borderBottom: '2px solid transparent',
    transition: 'all 0.2s ease',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.75rem',
    fontWeight: '600',
    color: '#8b9dc3',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    fontFamily: 'monospace',
  },
  input: {
    padding: '0.75rem',
    background: '#050a14',
    border: '1px solid #1e3a5f',
    borderRadius: '0.375rem',
    color: '#e5f2ff',
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'all 0.2s ease',
    fontFamily: 'system-ui',
  },
  ctaButton: {
    padding: '0.75rem',
    marginTop: '0.5rem',
    background: 'linear-gradient(135deg, #7c3aed 0%, #00e5ff 100%)',
    border: 'none',
    borderRadius: '0.375rem',
    color: '#050a14',
    fontSize: '0.875rem',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  forgotLink: {
    fontSize: '0.75rem',
    color: '#00e5ff',
    textDecoration: 'none',
    textAlign: 'center',
    marginTop: '0.5rem',
    display: 'block',
  },
  divider: {
    height: '1px',
    background: '#1e3a5f',
    margin: '1.5rem 0',
  },
  termsText: {
    fontSize: '0.65rem',
    color: '#8b9dc3',
    textAlign: 'center',
    lineHeight: '1.5',
  },
  termsLink: {
    color: '#00e5ff',
    textDecoration: 'none',
  },
};
