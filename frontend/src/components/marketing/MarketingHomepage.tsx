import React, { useState, useEffect } from 'react';
import {
  Zap,
  Brain,
  Cpu,
  Globe,
  Mic,
  Save,
  ArrowRight,
} from 'lucide-react';

interface MarketingHomepageProps {
  onGetStarted?: () => void;
}

const colors = {
  bg: '#050a14',
  card: '#0f1f38',
  border: '#1e3a5f',
  cyan: '#00e5ff',
  violet: '#7c3aed',
  pink: '#f472b6',
  green: '#10b981',
};

export default function MarketingHomepage({ onGetStarted = () => {} }: MarketingHomepageProps) {
  const [flipped, setFlipped] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ============ HERO ============
  const HeroSection = () => (
    <section style={heroStyles.container}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes slideIn {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .gate-box { animation: pulse 2s ease-in-out infinite; }
        .gate-box:nth-child(1) { animation-delay: 0s; }
        .gate-box:nth-child(2) { animation-delay: 0.4s; }
        .gate-box:nth-child(3) { animation-delay: 0.8s; }
        .gate-box:nth-child(4) { animation-delay: 1.2s; }
        .gate-box:nth-child(5) { animation-delay: 1.6s; }
        .hero-text { animation: slideIn 0.8s ease-out; }
      `}</style>

      <div style={heroStyles.content}>
        <div style={{ ...heroStyles.textBlock, animationName: 'slideIn' }}>
          <h1 style={heroStyles.headline}>Build Quantum Circuits. In Your Browser.</h1>
          <p style={heroStyles.subheadline}>
            Simulate quantum circuits with Qiskit, visualize on Bloch spheres, and collaborate with AI.
          </p>

          <div style={heroStyles.ctaRow}>
            <button style={heroStyles.ctaPrimary} onClick={onGetStarted}>
              Get Started <ArrowRight size={16} style={{ marginLeft: '0.5rem' }} />
            </button>
            <button style={heroStyles.ctaSecondary}>View Demo</button>
          </div>
        </div>

        {/* Animated Circuit Diagram */}
        <div style={heroStyles.circuitContainer}>
          <svg viewBox="0 0 400 200" style={heroStyles.circuitSvg}>
            {/* Qubit wires */}
            {[0, 1, 2].map((q) => (
              <line
                key={`wire-${q}`}
                x1="20"
                y1={60 + q * 40}
                x2="380"
                y2={60 + q * 40}
                stroke={colors.cyan}
                strokeWidth="2"
                opacity="0.3"
              />
            ))}

            {/* Gate boxes */}
            {[0, 1, 2, 3, 4].map((i) => {
              const x = 80 + i * 50;
              const y = 30 + (i % 3) * 40;
              return (
                <g key={`gate-${i}`} className="gate-box">
                  <rect
                    x={x}
                    y={y}
                    width="30"
                    height="30"
                    fill={colors.violet}
                    stroke={colors.cyan}
                    strokeWidth="1"
                    rx="2"
                  />
                  <text
                    x={x + 15}
                    y={y + 20}
                    textAnchor="middle"
                    fill={colors.bg}
                    fontSize="12"
                    fontWeight="bold"
                  >
                    {['H', 'X', 'Z', 'CNOT', 'M'][i]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );

  // ============ FEATURE FLASHCARDS ============
  const features = [
    {
      icon: Zap,
      name: 'Circuit Builder',
      tag: 'DESIGN',
      desc: 'Drag-and-drop visual interface with real-time gate editing and qubit management.',
    },
    {
      icon: Cpu,
      name: 'Qiskit Engine',
      tag: 'SIMULATE',
      desc: 'Leverage real Qiskit Aer backend for accurate quantum simulations.',
    },
    {
      icon: Brain,
      name: 'AI Assistant',
      tag: 'EXPLAIN',
      desc: 'Claude-powered AI explains quantum gates and helps debug circuits.',
    },
    {
      icon: Globe,
      name: 'Bloch Sphere',
      tag: 'VISUALIZE',
      desc: '3D state visualization with live updates as you modify circuits.',
    },
    {
      icon: Mic,
      name: 'Voice Control',
      tag: 'VOICE',
      desc: 'Control gates and run simulations hands-free with voice commands.',
    },
    {
      icon: Save,
      name: 'Saved Circuits',
      tag: 'SHARE',
      desc: 'Persist circuits to the cloud and share with your quantum team.',
    },
  ];

  const FeatureFlashcards = () => (
    <section style={featureStyles.container}>
      <h2 style={featureStyles.heading}>Powerful Features</h2>
      <div style={featureStyles.cardsRow}>
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          const isFlipped = flipped === idx;
          const borderColors = [colors.cyan, colors.violet, colors.pink, colors.green, colors.cyan, colors.violet];

          return (
            <div
              key={idx}
              style={{
                ...featureStyles.cardWrapper,
                perspective: '1000px',
              }}
              onMouseEnter={() => setFlipped(idx)}
              onMouseLeave={() => setFlipped(null)}
            >
              <div
                style={{
                  ...featureStyles.card,
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  transition: 'transform 0.4s ease-out',
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Front */}
                <div
                  style={{
                    ...featureStyles.cardFace,
                    borderTopColor: borderColors[idx],
                  }}
                >
                  <Icon size={32} color={borderColors[idx]} />
                  <h3 style={featureStyles.cardName}>{feature.name}</h3>
                  <span style={featureStyles.cardTag}>{feature.tag}</span>
                </div>

                {/* Back */}
                <div
                  style={{
                    ...featureStyles.cardFace,
                    ...featureStyles.cardBack,
                    borderTopColor: borderColors[idx],
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <p style={featureStyles.cardDescFull}>{feature.desc}</p>
                  <button style={featureStyles.learnMoreBtn}>Learn more →</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );

  const BlochCollaboration = () => (
    <section style={blochCollabStyles.container}>
      <div style={blochCollabStyles.grid}>
        <div style={blochCollabStyles.card}>
          <h2 style={blochCollabStyles.heading}>Bloch Sphere Insights</h2>
          <p style={blochCollabStyles.text}>
            Visualize qubit state evolution, superposition, and entanglement in real time.
            Our interactive Bloch display brings quantum state changes to life.
          </p>
          <ul style={blochCollabStyles.list}>
            <li>Superposition tracking</li>
            <li>Phase &amp; amplitude analysis</li>
            <li>Live measurement previews</li>
          </ul>
        </div>

        <div style={blochCollabStyles.card}> 
          <h2 style={blochCollabStyles.heading}>Team Collaboration</h2>
          <p style={blochCollabStyles.text}>
            Share circuits instantly by email and collaborate across projects without leaving the platform.
            Keep your research team aligned with shared circuit drafts and simulation notes.
          </p>
          <ul style={blochCollabStyles.list}>
            <li>Instant email sharing</li>
            <li>Project-level circuit management</li>
            <li>AI-assisted documentation</li>
          </ul>
        </div>
      </div>
    </section>
  );

  // ============ HOW IT WORKS ============
  const HowItWorks = () => (
    <section style={howStyles.container}>
      <h2 style={howStyles.heading}>How It Works</h2>
      <div style={howStyles.timeline}>
        {[
          { step: 1, title: 'Place Gates', desc: 'Build your circuit visually', icon: Zap },
          { step: 2, title: 'Run Simulation', desc: 'Execute on Qiskit backend', icon: Cpu },
          { step: 3, title: 'Analyze Results', desc: 'Visualize on Bloch sphere', icon: Globe },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} style={howStyles.stepWrapper}>
              <div style={howStyles.stepBox}>
                <div style={howStyles.stepNumber}>{item.step}</div>
                <Icon size={32} color={colors.cyan} />
                <h3 style={howStyles.stepTitle}>{item.title}</h3>
                <p style={howStyles.stepDesc}>{item.desc}</p>
              </div>
              {idx < 2 && <div style={howStyles.connector} />}
            </div>
          );
        })}
      </div>
    </section>
  );

  // ============ STATS BAR ============
  const StatsBar = () => (
    <section style={statsStyles.container}>
      {[
        '10+ Quantum Gates',
        'Real Qiskit Backend',
        'Claude AI Powered',
        'Voice Enabled',
      ].map((stat, idx) => (
        <div key={idx} style={statsStyles.stat}>
          <p style={statsStyles.statText}>{stat}</p>
        </div>
      ))}
    </section>
  );

  // ============ TESTIMONIALS ============
  const testimonials = [
    {
      initials: 'JD',
      name: 'Dr. Jane Davis',
      title: 'Quantum Researcher, MIT',
      quote: 'QuantCloud made quantum simulation accessible to everyone on our team.',
    },
    {
      initials: 'RK',
      name: 'Ravi Kumar',
      title: 'Physics Prof, Stanford',
      quote: 'The AI assistant explains gates better than my textbook ever could.',
    },
    {
      initials: 'SM',
      name: 'Sarah Martinez',
      title: 'QC Startup Founder',
      quote: 'Saved us months of development time. Voice control is game-changing.',
    },
  ];

  const Testimonials = () => (
    <section style={testimonialStyles.container}>
      <h2 style={testimonialStyles.heading}>What Researchers Say</h2>
      <div style={testimonialStyles.grid}>
        {testimonials.map((testi, idx) => (
          <div key={idx} style={testimonialStyles.card}>
            <div style={testimonialStyles.avatar}>
              <span style={testimonialStyles.avatarInitials}>{testi.initials}</span>
            </div>
            <p style={testimonialStyles.quote}>"{testi.quote}"</p>
            <h4 style={testimonialStyles.name}>{testi.name}</h4>
            <p style={testimonialStyles.title}>{testi.title}</p>
          </div>
        ))}
      </div>
    </section>
  );

  // ============ CTA FOOTER ============
  const CTAFooter = () => (
    <section style={ctaFooterStyles.container}>
      <h2 style={ctaFooterStyles.headline}>Start building quantum circuits today</h2>
      <button style={ctaFooterStyles.button}>Sign Up Free</button>
    </section>
  );

  return (
    <div style={{ background: colors.bg, color: '#e5f2ff', fontFamily: 'system-ui' }}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; padding: 0; }
        input, button { font-family: inherit; }
        button:hover { transform: translateY(-2px); }
        a { color: ${colors.cyan}; text-decoration: none; }
      `}</style>

      <HeroSection />
      <FeatureFlashcards />
      <BlochCollaboration />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <CTAFooter />

      {/* Scroll progress indicator */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: '4px',
          background: `linear-gradient(90deg, ${colors.violet} 0%, ${colors.cyan} 100%)`,
          width: `${scrollProgress * 100}%`,
          zIndex: 999,
        }}
      />
    </div>
  );
}

// ============ STYLES ============
const heroStyles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '6rem 4rem',
    minHeight: '90vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: colors.bg,
    borderBottom: `1px solid ${colors.border}`,
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '4rem',
    maxWidth: '1200px',
    width: '100%',
  },
  textBlock: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  headline: {
    fontSize: '3.5rem',
    fontWeight: '800',
    lineHeight: '1.2',
    marginBottom: '1rem',
    background: `linear-gradient(135deg, ${colors.cyan} 0%, ${colors.violet} 100%)`,
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subheadline: {
    fontSize: '1.125rem',
    color: '#8b9dc3',
    marginBottom: '2rem',
    lineHeight: '1.6',
  },
  ctaRow: {
    display: 'flex',
    gap: '1rem',
  },
  ctaPrimary: {
    padding: '0.875rem 1.75rem',
    background: `linear-gradient(135deg, ${colors.violet} 0%, ${colors.cyan} 100%)`,
    border: 'none',
    borderRadius: '0.375rem',
    color: colors.bg,
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    transition: 'all 0.3s ease',
  },
  ctaSecondary: {
    padding: '0.875rem 1.75rem',
    background: 'transparent',
    border: `1px solid ${colors.cyan}`,
    borderRadius: '0.375rem',
    color: colors.cyan,
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  circuitContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circuitSvg: {
    width: '100%',
    height: 'auto',
  },
};

const featureStyles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '6rem 4rem',
    background: colors.bg,
    borderBottom: `1px solid ${colors.border}`,
  },
  heading: {
    fontSize: '2rem',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: '3rem',
  },
  cardsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '1rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  cardWrapper: {
    width: '100%',
  },
  card: {
    width: '100%',
    height: '220px',
    position: 'relative',
  },
  cardFace: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderTopWidth: '3px',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    backfaceVisibility: 'hidden',
  },
  cardBack: {
    justifyContent: 'space-between',
  },
  cardName: {
    fontSize: '1rem',
    fontWeight: '600',
    marginTop: '0.75rem',
  },
  cardTag: {
    fontSize: '0.65rem',
    color: colors.cyan,
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    marginTop: '0.5rem',
  },
  cardDescFull: {
    fontSize: '0.85rem',
    lineHeight: '1.5',
    color: '#8b9dc3',
  },
  learnMoreBtn: {
    padding: '0.5rem 1rem',
    background: colors.violet,
    border: 'none',
    borderRadius: '0.25rem',
    color: '#fff',
    fontSize: '0.75rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
};

const blochCollabStyles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '6rem 4rem',
    background: 'linear-gradient(180deg, rgba(7, 14, 27, 0.95) 0%, rgba(5, 10, 20, 1) 100%)',
    borderBottom: `1px solid ${colors.border}`,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1.5rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  card: {
    padding: '2.5rem',
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: '0.75rem',
    boxShadow: '0 24px 60px rgba(0, 0, 0, 0.18)',
  },
  heading: {
    fontSize: '1.75rem',
    fontWeight: '700',
    marginBottom: '1rem',
  },
  text: {
    color: '#b3c7dd',
    lineHeight: '1.75',
    marginBottom: '1.25rem',
  },
  list: {
    listStyle: 'disc',
    paddingLeft: '1.25rem',
    color: '#8b9dc3',
    lineHeight: '1.8',
  },
};

const howStyles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '6rem 4rem',
    background: colors.bg,
    borderBottom: `1px solid ${colors.border}`,
  },
  heading: {
    fontSize: '2rem',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: '3rem',
  },
  timeline: {
    display: 'flex',
    gap: '2rem',
    maxWidth: '1000px',
    margin: '0 auto',
    position: 'relative',
  },
  stepWrapper: {
    flex: 1,
    position: 'relative',
  },
  stepBox: {
    padding: '2rem',
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: '0.5rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  stepNumber: {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: colors.cyan,
    marginBottom: '1rem',
    opacity: 0.5,
  },
  stepTitle: {
    fontSize: '1.125rem',
    fontWeight: '600',
    marginTop: '0.75rem',
  },
  stepDesc: {
    fontSize: '0.875rem',
    color: '#8b9dc3',
    marginTop: '0.5rem',
  },
  connector: {
    position: 'absolute',
    top: '50%',
    right: '-1rem',
    width: '1rem',
    height: '2px',
    background: `linear-gradient(90deg, ${colors.cyan} 0%, transparent 100%)`,
  },
};

const statsStyles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    background: `linear-gradient(135deg, ${colors.violet}20 0%, ${colors.cyan}20 100%)`,
    borderTop: `1px solid ${colors.border}`,
    borderBottom: `1px solid ${colors.border}`,
  },
  stat: {
    padding: '2rem',
    textAlign: 'center',
    borderRight: `1px solid ${colors.border}`,
  },
  statText: {
    fontSize: '1rem',
    fontWeight: '600',
    color: colors.cyan,
  },
};

const testimonialStyles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '6rem 4rem',
    background: colors.bg,
    borderBottom: `1px solid ${colors.border}`,
  },
  heading: {
    fontSize: '2rem',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: '3rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  card: {
    padding: '2rem',
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: '0.5rem',
    textAlign: 'center',
  },
  avatar: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: `linear-gradient(135deg, ${colors.violet} 0%, ${colors.cyan} 100%)`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1rem',
  },
  avatarInitials: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: colors.bg,
  },
  quote: {
    fontSize: '1rem',
    fontStyle: 'italic',
    color: '#8b9dc3',
    marginBottom: '1rem',
    lineHeight: '1.6',
  },
  name: {
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: '0.25rem',
  },
  title: {
    fontSize: '0.875rem',
    color: colors.cyan,
  },
};

const ctaFooterStyles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '4rem',
    background: `linear-gradient(135deg, ${colors.violet} 0%, ${colors.cyan} 100%)`,
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '2rem',
  },
  headline: {
    fontSize: '2rem',
    fontWeight: '800',
    color: colors.bg,
  },
  button: {
    padding: '1rem 2.5rem',
    background: colors.bg,
    border: 'none',
    borderRadius: '0.375rem',
    color: colors.cyan,
    fontSize: '1rem',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
};
