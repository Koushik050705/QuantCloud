import React from 'react';

interface ResultsData {
  probabilities: { [key: string]: number };
  counts: { [key: string]: number };
  shots: number;
}

export default function ProbabilityChart({ results }: { results?: ResultsData }) {
  if (!results) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: '#b3baff' }}>
        <p>Run a circuit to see results...</p>
      </div>
    );
  }

  const states = Object.keys(results.probabilities);
  const probs = Object.values(results.probabilities).map(p => p * 100);

  return (
    <div style={{ background: 'rgba(30,35,70,0.9)', borderRadius: '0.7rem', padding: '1.5rem' }}>
      <h3 style={{ color: '#00e6d6', marginBottom: '1rem' }}>📊 Measurement Results</h3>
      
      {/* Simple SVG Bar Chart */}
      <svg width="100%" height="300" viewBox="0 0 500 300" style={{ marginBottom: '1.5rem' }}>
        {/* Y-axis */}
        <line x1="40" y1="20" x2="40" y2="260" stroke="#666" strokeWidth="2" />
        {/* X-axis */}
        <line x1="40" y1="260" x2="480" y2="260" stroke="#666" strokeWidth="2" />
        
        {/* Y-axis label */}
        <text x="15" y="140" fontSize="12" fill="#b3baff" textAnchor="end">Probability (%)</text>
        {/* X-axis label */}
        <text x="260" y="290" fontSize="12" fill="#b3baff" textAnchor="middle">Quantum States</text>
        
        {/* Grid lines and scale */}
        {[0, 25, 50, 75, 100].map(val => (
          <g key={`scale-${val}`}>
            <line x1="35" y1={260 - (val / 100) * 240} x2="40" y2={260 - (val / 100) * 240} stroke="#666" strokeWidth="1" />
            <text x="35" y={263 - (val / 100) * 240} fontSize="11" fill="#888" textAnchor="end">{val}</text>
          </g>
        ))}
        
        {/* Bars */}
        {states.map((state, idx) => {
          const barWidth = (440 / states.length) * 0.7;
          const barX = 50 + (idx * 440) / states.length + (440 / states.length - barWidth) / 2;
          const barHeight = (probs[idx] / 100) * 240;
          const barY = 260 - barHeight;
          
          return (
            <g key={`bar-${state}`}>
              {/* Bar */}
              <rect
                x={barX}
                y={barY}
                width={barWidth}
                height={barHeight}
                fill="#7c4dff"
                opacity="0.8"
              />
              {/* Bar label (state) */}
              <text
                x={barX + barWidth / 2}
                y="280"
                fontSize="12"
                fill="#b3baff"
                textAnchor="middle"
              >
                |{state}⟩
              </text>
              {/* Probability value */}
              <text
                x={barX + barWidth / 2}
                y={barY - 5}
                fontSize="11"
                fill="#00e6d6"
                textAnchor="middle"
                fontWeight="bold"
              >
                {probs[idx].toFixed(1)}%
              </text>
            </g>
          );
        })}
      </svg>
      
      {/* Summary */}
      <div style={{ marginTop: '1rem', color: '#b3baff', fontSize: '0.95rem' }}>
        <p><strong>Summary ({results.shots} shots):</strong></p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {Object.entries(results.counts).map(([state, count]) => (
            <div key={state} style={{ padding: '0.5rem', background: 'rgba(124,77,255,0.1)', borderRadius: '0.4rem' }}>
              <p style={{ margin: '0 0 0.25rem 0' }}>State |{state}⟩</p>
              <p style={{ margin: 0, color: '#00e6d6', fontWeight: 'bold' }}>{count} / {((count / results.shots) * 100).toFixed(2)}%</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
