/**
 * API Service for connecting to QuantCloud backend
 * Use REACT_APP_API_URL to switch between local and deployed backend.
 */

export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export interface Circuit {
  name: string;
  num_qubits: number;
  gates: string[][];
}

export interface CircuitResponse {
  circuit_id: string;
  status: string;
  message?: string;
}

export interface SimulationResult {
  result_id: string;
  status: string;
  counts: { [key: string]: number };
  probabilities: { [key: string]: number };
}

export interface ExplanationResponse {
  circuit_id: null | string;
  explanation: string;
  gates_summary: { [key: string]: string[] };
}

class QuantumAPI {
  /**
   * Create a new quantum circuit
   */
  async createCircuit(circuit: Circuit): Promise<CircuitResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/circuits/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(circuit),
      });

      if (!response.ok) {
        throw new Error(`Failed to create circuit: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Create circuit error:', error);
      throw error;
    }
  }

  /**
   * List all available circuits
   */
  async listCircuits(): Promise<string[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/circuits`, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error(`Failed to list circuits: ${response.statusText}`);
      }

      const data = await response.json();
      return data.circuits || [];
    } catch (error) {
      console.error('List circuits error:', error);
      throw error;
    }
  }

  /**
   * Get details of a specific circuit
   */
  async getCircuit(circuitId: string): Promise<Circuit> {
    try {
      const response = await fetch(`${API_BASE_URL}/circuits/${circuitId}`, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error(`Failed to get circuit: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Get circuit error:', error);
      throw error;
    }
  }

  /**
   * Simulate a quantum circuit
   */
  async simulateCircuit(
    circuitId: string,
    shots: number = 1024
  ): Promise<SimulationResult> {
    try {
      const response = await fetch(`${API_BASE_URL}/circuits/simulate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ circuit_id: circuitId, shots }),
      });

      if (!response.ok) {
        throw new Error(`Failed to simulate circuit: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Simulate circuit error:', error);
      throw error;
    }
  }

  /**
   * Get simulation results
   */
  async getResults(resultId: string): Promise<SimulationResult> {
    try {
      const response = await fetch(`${API_BASE_URL}/results/${resultId}`, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error(`Failed to get results: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Get results error:', error);
      throw error;
    }
  }

  /**
   * Get AI explanation for a circuit
   */
  async explainCircuit(circuit: Circuit): Promise<ExplanationResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/circuits/explain`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(circuit),
      });

      if (!response.ok) {
        throw new Error(`Failed to explain circuit: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Explain circuit error:', error);
      throw error;
    }
  }

  /**
   * Check if backend is available
   */
  async isBackendAvailable(): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/`, {
        method: 'GET',
      });
      return response.ok;
    } catch (error) {
      console.warn('Backend not available:', error);
      return false;
    }
  }
}

export const quantumAPI = new QuantumAPI();
