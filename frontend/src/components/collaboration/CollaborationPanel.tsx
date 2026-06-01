import React, { useState } from 'react';
import { API_BASE_URL } from '../../services/quantumAPI';

interface CollaborationPanelProps {
  circuit: string[][];
  isLoggedIn: boolean;
  userEmail?: string;
}

interface SharedCircuit {
  id: string;
  name: string;
  owner: string;
  shared_with: string[];
  created_at: string;
}

export default function CollaborationPanel({ circuit, isLoggedIn, userEmail }: CollaborationPanelProps) {
  const [sharedCircuits, setSharedCircuits] = useState<SharedCircuit[]>([]);
  const [shareEmail, setShareEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (!shareEmail) return;
    if (!isLoggedIn) {
      alert('Log in to share circuits by email.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/circuits/share`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: shareEmail,
          name: 'Shared Quantum Circuit',
          circuit,
          num_qubits: circuit.length,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Unable to send email');
      }

      const newShare: SharedCircuit = {
        id: `shared_${Date.now()}`,
        name: 'Current Circuit',
        owner: userEmail || 'you',
        shared_with: [shareEmail],
        created_at: new Date().toISOString(),
      };
      setSharedCircuits([...sharedCircuits, newShare]);
      setShareEmail('');
      alert(`Circuit shared with ${shareEmail}`);
    } catch (error) {
      console.error('Share failed:', error);
      alert('Unable to send circuit: ' + (error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyPayload = async () => {
    const payload = JSON.stringify({
      name: 'Shared Quantum Circuit',
      circuit,
      num_qubits: circuit.length,
    }, null, 2);

    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      alert('Unable to copy payload. Please try again.');
    }
  };

  return (
    <div className="collaboration-panel">
      <div className="share-card">
        <div>
          <h3>Share Circuit</h3>
          <p>Send your current circuit to a collaborator via email.</p>
        </div>
        <div className="share-form">
          <input
            type="email"
            placeholder="Enter email to share with"
            value={shareEmail}
            onChange={(e) => setShareEmail(e.target.value)}
            disabled={!isLoggedIn}
          />
          <button onClick={handleShare} disabled={loading || !shareEmail || !isLoggedIn}>
            {loading ? 'Sending...' : 'Send Email'}
          </button>
        </div>
        <div className="share-actions">
          <button type="button" className="auth-link-button" onClick={handleCopyPayload}>
            {copied ? 'Copied!' : 'Copy Share Payload'}
          </button>
        </div>
      </div>

      {sharedCircuits.length > 0 ? (
        <div className="shared-list">
          {sharedCircuits.map((circuit) => (
            <div key={circuit.id} className="shared-item">
              <div>
                <p className="shared-name">{circuit.name}</p>
                <p className="shared-meta">Shared with {circuit.shared_with.join(', ')}</p>
              </div>
              <span>{new Date(circuit.created_at).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="preview-message">
          <p>{isLoggedIn ? 'Share a circuit by entering a team member email.' : 'Log in to enable secure circuit sharing.'}</p>
        </div>
      )}
    </div>
  );
}
