import React, { useState } from 'react';
import { Cpu, Brain, Cloud, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onLaunch?: () => void;
  onExplore?: () => void;
  onLogin?: (email: string, password: string) => void;
  onSignUp?: (email: string, password: string) => void;
}

const cards = [
  {
    icon: Cpu,
    title: 'Quantum Simulator',
    description: 'Build and execute quantum circuits with cloud-powered computation.',
    label: 'Start Simulation →',
  },
  {
    icon: Brain,
    title: 'Quantum AI',
    description: 'Integrate machine learning with quantum algorithms for advanced intelligence.',
    label: 'Explore AI →',
  },
  {
    icon: Cloud,
    title: 'Cloud Research Labs',
    description: 'Collaborate globally using scalable quantum cloud environments.',
    label: 'Open Labs →',
  },
];

export default function LandingPage({
  onLaunch = () => {},
  onExplore = () => {},
  onLogin = () => {},
  onSignUp = () => {},
}: LandingPageProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp) {
      if (password === confirmPassword) {
        onSignUp(email, password);
      } else {
        alert('Passwords do not match');
      }
    } else {
      onLogin(email, password);
    }
  };

  return (
    <div className="landing-page">
      <style>{`
        .landing-page {
          position: relative;
          overflow: hidden;
          background: radial-gradient(circle at top, rgba(0, 212, 255, 0.14), transparent 20%),
            radial-gradient(circle at 20% 110%, rgba(124, 58, 237, 0.16), transparent 20%),
            #04080f;
          color: #e6f7ff;
        }

        .landing-hero {
          position: relative;
          min-height: calc(100vh - 88px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6rem 2rem 5rem;
          z-index: 1;
          overflow: hidden;
        }

        .landing-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(4, 8, 18, 0.9), rgba(4, 8, 18, 0.75));
          pointer-events: none;
        }

        .landing-glow-grid {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 10% 20%, rgba(0, 230, 214, 0.18), transparent 20%),
            radial-gradient(circle at 90% 15%, rgba(124, 58, 237, 0.2), transparent 20%),
            linear-gradient(180deg, rgba(0, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          background-size: 100% 100%, 100% 100%, 60px 60px, 60px 60px;
          opacity: 0.75;
          filter: blur(1px);
        }

        .landing-flares {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image:
            radial-gradient(circle at 15% 15%, rgba(0, 255, 255, 0.18), transparent 15%),
            radial-gradient(circle at 85% 20%, rgba(124, 58, 237, 0.16), transparent 14%),
            radial-gradient(circle at 50% 70%, rgba(255, 255, 255, 0.08), transparent 10%);
          mix-blend-mode: screen;
        }

        .landing-particles {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .landing-particles span {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(0, 255, 255, 0.55);
          opacity: 0.4;
          filter: blur(0.4px);
          animation: drift 14s linear infinite;
        }

        @keyframes drift {
          0% { transform: translate(0, 0); opacity: 0.35; }
          50% { transform: translate(8px, -18px); opacity: 0.65; }
          100% { transform: translate(-4px, 16px); opacity: 0.35; }
        }

        .landing-content {
          position: relative;
          z-index: 2;
          width: min(1100px, 100%);
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 2.5rem;
          align-items: center;
          text-align: left;
        }

        .hero-left,
        .hero-right {
          position: relative;
          z-index: 2;
        }

        .hero-left {
          text-align: left;
        }

        .hero-right {
          display: flex;
          justify-content: flex-end;
          align-items: flex-start;
          position: relative;
        }

        .hero-right::before {
          content: '';
          position: absolute;
          inset: -8px 12px 12px -8px;
          border-radius: 2rem;
          background: rgba(0, 230, 214, 0.08);
          filter: blur(14px);
          pointer-events: none;
        }

        .auth-card {
          width: min(420px, 100%);
          background: rgba(7, 12, 23, 0.86);
          border: 1px solid rgba(0, 255, 255, 0.16);
          border-radius: 1.75rem;
          box-shadow: 0 56px 160px rgba(0, 0, 0, 0.28);
          backdrop-filter: blur(32px);
          padding: 2rem;
          display: grid;
          gap: 1.4rem;
          transform: translateY(-20px);
        }

        .auth-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
        }

        .auth-title {
          margin: 0;
          color: #f8fbff;
          font-size: 1.4rem;
          font-weight: 800;
        }

        .auth-tabs {
          display: flex;
          gap: 0.5rem;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.03);
          border-radius: 999px;
          padding: 0.25rem;
        }

        .auth-tab {
          flex: 1;
          border: none;
          background: transparent;
          color: rgba(230, 247, 255, 0.75);
          font-weight: 700;
          padding: 0.85rem 1rem;
          border-radius: 999px;
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease;
        }

        .auth-tab.active {
          background: rgba(0, 255, 255, 0.18);
          color: #effcff;
          box-shadow: 0 0 20px rgba(0, 230, 214, 0.12);
        }

        .auth-form {
          display: grid;
          gap: 1rem;
        }

        .auth-field {
          display: grid;
          gap: 0.45rem;
        }

        .auth-label {
          color: rgba(203, 218, 255, 0.7);
          font-size: 0.76rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
        }

        .auth-input {
          width: 100%;
          padding: 0.95rem 1rem;
          border-radius: 0.95rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
          color: #edf8ff;
          outline: none;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .auth-input:focus {
          border-color: rgba(0, 255, 255, 0.35);
          background: rgba(255, 255, 255, 0.06);
        }

        .auth-submit {
          width: 100%;
          padding: 1rem 1.15rem;
          border-radius: 999px;
          border: none;
          background: linear-gradient(135deg, rgba(0, 255, 255, 0.2), rgba(124, 58, 237, 0.2));
          color: #effcff;
          font-weight: 800;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .auth-submit:hover {
          transform: translateY(-1px);
          box-shadow: 0 18px 40px rgba(0, 255, 255, 0.14);
        }

        .auth-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          color: rgba(210, 227, 255, 0.7);
          font-size: 0.86rem;
        }

        .auth-link-button {
          background: transparent;
          border: none;
          color: #8ac9ff;
          font-weight: 700;
          cursor: pointer;
          text-decoration: underline;
          padding: 0;
        }

        .hero-pill-row {
          display: inline-flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.75rem;
          padding: 0.85rem 1.4rem;
          border: 1px solid rgba(0, 255, 255, 0.22);
          border-radius: 999px;
          backdrop-filter: blur(18px);
          background: rgba(255, 255, 255, 0.03);
          color: #b5f5ff;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          font-size: 0.82rem;
          font-weight: 700;
          justify-self: center;
          box-shadow: 0 0 24px rgba(0, 255, 255, 0.09);
        }

        .hero-pill-row span {
          padding: 0.55rem 0.9rem;
          background: rgba(0, 255, 255, 0.08);
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .hero-title {
          font-size: clamp(3.4rem, 5vw, 5.4rem);
          line-height: 0.94;
          font-weight: 800;
          margin: 0;
          letter-spacing: -0.05em;
          background: linear-gradient(90deg, #f8fbff 0%, #00e6d6 35%, #7c3aed 100%);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          text-shadow: 0 18px 45px rgba(0, 0, 0, 0.28);
        }

        .hero-copy {
          max-width: 760px;
          margin: 0 auto;
          color: rgba(227, 241, 255, 0.82);
          font-size: 1.05rem;
          line-height: 1.85;
          letter-spacing: 0.01em;
        }

        .hero-actions {
          display: inline-flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 1.75rem;
        }

        .hero-btn {
          min-width: 190px;
          padding: 1rem 1.65rem;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          font-size: 0.98rem;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          letter-spacing: 0.01em;
          backdrop-filter: blur(14px);
        }

        .hero-btn-primary {
          background: linear-gradient(135deg, rgba(0, 230, 214, 0.22), rgba(0, 230, 214, 0.15));
          color: #effcff;
          box-shadow: 0 20px 60px rgba(0, 230, 214, 0.16);
          border-color: rgba(0, 230, 214, 0.35);
        }

        .hero-btn-secondary {
          background: rgba(255, 255, 255, 0.04);
          color: #d8e7ff;
          border-color: rgba(255, 255, 255, 0.16);
        }

        .hero-btn:hover {
          transform: translateY(-2px);
        }

        .landing-card-row {
          display: grid;
          grid-template-columns: repeat(3, minmax(250px, 1fr));
          gap: 1.5rem;
          padding: 2rem 0 4rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .landing-card {
          background: rgba(7, 12, 23, 0.74);
          border: 1px solid rgba(0, 230, 214, 0.12);
          border-radius: 1.5rem;
          box-shadow: 0 32px 80px rgba(0, 0, 0, 0.24);
          backdrop-filter: blur(24px);
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          min-height: 310px;
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .landing-card:hover {
          transform: translateY(-6px);
          border-color: rgba(124, 58, 237, 0.3);
        }

        .card-icon {
          width: 52px;
          height: 52px;
          border-radius: 18px;
          display: grid;
          place-items: center;
          background: rgba(0, 255, 255, 0.14);
          color: #00e6d6;
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
        }

        .card-title {
          margin: 0;
          font-size: 1.45rem;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .card-copy {
          margin: 0;
          color: rgba(219, 231, 255, 0.8);
          line-height: 1.75;
          flex: 1;
        }

        .card-action {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          color: #8ac9ff;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          font-size: 0.82rem;
          white-space: nowrap;
        }

        .glow-line {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: calc(100% - 4rem);
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(0, 230, 214, 0.4), transparent);
          opacity: 0.9;
        }

        @media (max-width: 1024px) {
          .landing-card-row {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 1024px) {
          .landing-content {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero-left,
          .hero-right {
            justify-items: center;
          }

          .hero-right {
            justify-content: center;
          }
        }

        @media (max-width: 820px) {
          .landing-hero {
            padding: 4.5rem 1.5rem 3rem;
          }

          .hero-title {
            font-size: 3rem;
          }

          .landing-content {
            gap: 1.75rem;
          }

          .nav-center {
            position: static;
            transform: none;
            justify-content: center;
            flex-wrap: wrap;
            gap: 1rem;
            margin-top: 0.75rem;
          }

          .nav-actions {
            position: relative;
            justify-content: flex-end;
          }

          .quantum-navbar {
            padding: 1rem 1.25rem;
          }
        }
      `}</style>

      <section className="landing-hero">
        <div className="landing-glow-grid" />
        <div className="landing-flares" />
        <div className="landing-particles">
          {[...Array(12)].map((_, index) => (
            <span
              key={index}
              style={{
                top: `${10 + index * 7}%`,
                left: `${index * 8 + 5}%`,
                animationDelay: `${index * 0.8}s`,
                width: `${4 + (index % 3) * 2}px`,
                height: `${4 + (index % 3) * 2}px`,
              }}
            />
          ))}
        </div>

        <div className="landing-content">
          <div className="hero-left">
            <span className="hero-badge">⚛ Powering Quantum Innovation</span>
            <h1 className="hero-title">The Future of Quantum Computing, Now in Your Hands</h1>
            <p className="hero-copy">
              Run quantum simulations, AI-powered computations, and cloud-based quantum experiments with real-time processing.
            </p>
            <div className="hero-pill-row">
              <span>Quantum Research Labs</span>
              <span>Live Cloud Nodes</span>
              <span>Team-ready Circuits</span>
            </div>
            <div className="hero-actions">
              <button className="hero-btn hero-btn-primary" onClick={onLaunch}>
                Launch Simulator
                <ArrowRight size={18} />
              </button>
              <button className="hero-btn hero-btn-secondary" onClick={onExplore}>
                Explore Platform
              </button>
            </div>
          </div>

          <div className="hero-right">
            <div className="auth-card">
              <div className="auth-card-header">
                <div>
                  <p className="auth-title">Access QuantCloud</p>
                  <p style={{ color: 'rgba(203, 218, 255, 0.7)', margin: '0.5rem 0 0', fontSize: '0.95rem' }}>
                    Sign in to launch simulations and collaborate with your team.
                  </p>
                </div>
                <div className="auth-tabs">
                  <button
                    type="button"
                    className={`auth-tab ${!isSignUp ? 'active' : ''}`}
                    onClick={() => setIsSignUp(false)}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    className={`auth-tab ${isSignUp ? 'active' : ''}`}
                    onClick={() => setIsSignUp(true)}
                  >
                    Sign Up
                  </button>
                </div>
              </div>

              <form className="auth-form" onSubmit={handleSubmit}>
                <div className="auth-field">
                  <label className="auth-label">Email</label>
                  <input
                    className="auth-input"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="auth-field">
                  <label className="auth-label">Password</label>
                  <input
                    className="auth-input"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                </div>

                {isSignUp && (
                  <div className="auth-field">
                    <label className="auth-label">Confirm Password</label>
                    <input
                      className="auth-input"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm your password"
                      required
                    />
                  </div>
                )}

                <button className="auth-submit" type="submit">
                  {isSignUp ? 'Create Account' : 'Sign In'}
                </button>
              </form>

              <div className="auth-footer">
                <span>{isSignUp ? 'Already have an account?' : 'New to QuantCloud?'}</span>
                <button
                  type="button"
                  className="auth-link-button"
                  onClick={() => setIsSignUp(!isSignUp)}
                >
                  {isSignUp ? 'Sign In' : 'Sign Up'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="landing-card-row">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <article key={idx} className="landing-card">
              <div className="card-icon">
                <Icon size={22} />
              </div>
              <div>
                <h3 className="card-title">{card.title}</h3>
                <p className="card-copy">{card.description}</p>
              </div>
              <span className="card-action">{card.label}</span>
            </article>
          );
        })}
      </section>

      <div className="glow-line" />
    </div>
  );
}
