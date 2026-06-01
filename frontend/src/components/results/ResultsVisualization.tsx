import React, { useEffect, useState } from 'react';
import ProbabilityChart from './ProbabilityChart';
import PlotlyBlochSphere from './PlotlyBlochSphere';
import { API_BASE_URL } from '../../services/quantumAPI';

interface SimulationResult {
  result_id: string;
  status: string;
  counts: { [key: string]: number };
  probabilities: { [key: string]: number };
  shots?: number;
  debug?: string[];
}

interface ResultsVisualizationProps {
  results?: SimulationResult | null;
  isLoading?: boolean;
  isLoggedIn?: boolean;
  circuitId?: string | null;
  showDebug?: boolean;
  onToggleDebug?: () => void;
  onRequestSmtpTest?: () => void;
}

export default function ResultsVisualization({
  results,
  isLoading = false,
  isLoggedIn = false,
  circuitId,
  showDebug = false,
  onToggleDebug,
  onRequestSmtpTest,
}: ResultsVisualizationProps) {
  const resultsWithShots = React.useMemo(
    () => (results ? { ...results, shots: results.shots || 1024 } : null),
    [results]
  );
  const [blochData, setBlochData] = useState<any[] | null>(null);
  const [blochError, setBlochError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBloch() {
      if (!resultsWithShots || !circuitId) {
        setBlochData(null);
        return;
      }

      try {
        const resp = await fetch(`${API_BASE_URL}/circuits/statevector`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ circuit_id: circuitId }),
        });
        if (!resp.ok) {
          const errorBody = await resp.text();
          setBlochError(`Bloch fetch failed: ${errorBody}`);
          return;
        }
        const data = await resp.json();
        setBlochData(data.bloch || null);
      } catch (e) {
        console.warn('Failed to fetch bloch data', e);
        setBlochError('Unable to fetch Bloch data for this circuit.');
      }
    }

    fetchBloch();
  }, [resultsWithShots, circuitId]);

  if (!isLoggedIn) {
    return (
      <div className="results-preview-panel">
        <h3>Results Visualization</h3>
        <p>Sign in to run circuits and view probability charts, Bloch sphere feedback, and advanced analytics.</p>
      </div>
    );
  }

  return (
    <div className="results-visualization">
      {isLoading && (
        <div className="results-status-card">
          <p>🔄 Simulating quantum circuit...</p>
        </div>
      )}

      {!isLoading && !resultsWithShots && (
        <div className="results-status-card">
          <p>Build a circuit and click "Run Circuit ▶" to see simulation results here.</p>
        </div>
      )}

      {!isLoading && resultsWithShots && (
        <>
          <div className="results-controls" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            {onToggleDebug && (
              <button className="nav-button" onClick={onToggleDebug} aria-label="Toggle debug details">
                {showDebug ? 'Hide Debug Details' : 'Show Debug Details'}
              </button>
            )}
            {onRequestSmtpTest && (
              <button className="nav-button" onClick={onRequestSmtpTest} aria-label="Verify SMTP settings">
                Verify SMTP
              </button>
            )}
          </div>

          <div className="results-grid">
            <ProbabilityChart results={resultsWithShots as any} />
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', minWidth: 320 }}>
              {blochData && blochData.length > 0 ? (
                blochData.map((b) => (
                  <PlotlyBlochSphere key={b.qubit} data={b.bloch} />
                ))
              ) : (
                <div style={{ minWidth: 320, padding: '1.5rem', background: 'rgba(20,24,50,0.9)', borderRadius: '1rem', color: '#b3baff' }}>
                  <h4>Bloch visualization</h4>
                  <p>{blochError || 'Run a simulation to display 3D Bloch data for each qubit.'}</p>
                </div>
              )}
            </div>
          </div>

          {showDebug && results?.debug && (
            <div className="debug-panel" style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(10, 14, 32, 0.95)', borderRadius: '1rem' }}>
              <h4>Backend debug trace</h4>
              <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', marginTop: '0.75rem' }}>
                {results.debug.join('\n')}
              </pre>
            </div>
          )}
        </>
      )}
    </div>
  );
}
