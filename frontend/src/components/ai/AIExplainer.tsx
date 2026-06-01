import React, { useState } from 'react';
import { API_BASE_URL } from '../../services/quantumAPI';

interface CircuitData {
  num_qubits: number;
  gates: string[][];
  name: string;
}

interface ExplanationData {
  explanation: string;
  gates_summary: { [key: string]: string[] };
}

interface AIExplainerProps {
  circuit?: CircuitData;
  isLoggedIn?: boolean;
}

export default function AIExplainer({ circuit, isLoggedIn = false }: AIExplainerProps) {
  const [explanation, setExplanation] = useState<ExplanationData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleExplain = async () => {
    if (!circuit) return;
    if (!isLoggedIn) {
      alert('Sign in to use AI explanations.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/circuits/explain`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: circuit.name || 'Unnamed Circuit',
          num_qubits: circuit.num_qubits,
          gates: circuit.gates,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        setExplanation(data);
      }
    } catch (error) {
      console.error('Failed to get explanation:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-explainer">
      <div className="ai-action-row">
        <button
          onClick={handleExplain}
          disabled={loading || !circuit || !isLoggedIn}
          className="primary-button"
        >
          {loading ? 'Explaining...' : '🤖 AI Explain Circuit'}
        </button>
      </div>

      {explanation && (
        <div className="ai-output-card">
          <h3>Circuit Explanation</h3>
          <div className="ai-text">
            {explanation.explanation}
          </div>
          <div className="ai-summary">
            <strong>Gate Summary:</strong>
            {Object.entries(explanation.gates_summary).map(([qubit, gates]) => (
              <p key={qubit}>{qubit}: {gates.length > 0 ? gates.join(' → ') : 'No gates'}</p>
            ))}
          </div>
        </div>
      )}

      {!circuit && (
        <div className="preview-message">
          <p>Create or load a circuit to get AI explanations.</p>
        </div>
      )}

      {circuit && !isLoggedIn && (
        <div className="preview-message">
          <p>Sign in to enable AI circuit explanations.</p>
        </div>
      )}
    </div>
  );
}
