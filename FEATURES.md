# QuantCloud Advanced Features Guide

## Table of Contents
1. [Circuit Builder](#circuit-builder)
2. [Results Visualization](#results-visualization)
3. [AI Circuit Assistant](#ai-circuit-assistant)
4. [Collaboration & Sharing](#collaboration--sharing)
5. [Project Management](#project-management)
6. [Cloud Integration (IBM Quantum)](#cloud-integration)
7. [Authentication](#authentication)

---

## Circuit Builder

### Features
- **Drag-and-Drop Interface**: Intuitively place quantum gates onto qubits
- **Dynamic Qubit Management**: Add/remove qubits on the fly
- **Supported Gates**:
  - **H (Hadamard)**: Creates superposition state
  - **X (Pauli-X)**: Bit-flip operation (NOT gate)
  - **Z (Pauli-Z)**: Phase-flip operation
  - **CNOT**: Controlled-NOT for entanglement

### Usage
1. Select number of qubits using +/- buttons
2. Drag gates from the palette to qubit rows
3. Build your quantum circuit visually
4. Click "Run Circuit" to simulate

### Example Circuits

#### Bell State (Entanglement)
```
Circuit: 2 qubits
q[0]: H → CNOT(control)
q[1]: ───→ CNOT(target)
Result: 50% |00⟩, 50% |11⟩
```

#### Superposition
```
Circuit: 1 qubit
q[0]: H
Result: 50% |0⟩, 50% |1⟩
```

---

## Results Visualization

### Components

#### Probability Distribution Chart
- Interactive bar chart showing measurement probabilities
- X-axis: Quantum states (e.g., |00⟩, |01⟩, |10⟩, |11⟩)
- Y-axis: Probability percentages
- Based on simulation shots

#### Bloch Sphere
- Single-qubit state representation on the Bloch sphere
- Shows |0⟩ state at north pole, |1⟩ at south pole
- Superposition states shown as vectors on sphere surface

#### State Summary
- Detailed measurement statistics
- Shows count and percentage for each outcome
- Total shots performed

### Interpreting Results

**Probability Graph**
- Higher bars indicate more likely measurement outcomes
- Equal heights suggest superposition or maximum uncertainty
- Skewed distribution indicates biased state

**Bloch Sphere**
- Vector at (0,0,1): State |0⟩ (100% measurements give 0)
- Vector at (0,0,-1): State |1⟩ (100% measurements give 1)
- Vector on equator: Equal superposition (50/50)

---

## AI Circuit Assistant

### Features
- **Gate Explanations**: Understand what each gate does
- **Circuit Summary**: See the full gate sequence per qubit
- **Quantum Concepts**: Learn about superposition, entanglement, phases

### How to Use
1. Build or load a circuit
2. Click "🤖 AI Explain Circuit"
3. Read the detailed explanation of:
   - Each gate's function
   - Superposition states created
   - Entanglement effects

### Example Explanations

**Hadamard Gate (H)**
"Hadamard gate creates superposition"
- Transforms |0⟩ to (|0⟩ + |1⟩)/√2
- Transforms |1⟩ to (|0⟩ - |1⟩)/√2

**CNOT Gate**
"CNOT gate creates entanglement between qubits"
- Flips target qubit if control qubit is |1⟩
- Creates correlated measurement outcomes

---

## Collaboration & Sharing

### Features
- **Share Circuits**: Send circuits to team members via email
- **Shared Circuit Tracking**: View all shared projects
- **Real-time Updates**: (Future) Live collaborative editing

### How to Share
1. Navigate to "Collaboration" section
2. Enter team member's email
3. Click "Share" to send circuit access
4. Recipient can view and simulate the shared circuit

### Sharing Workflow
```
User A creates circuit
    ↓
User A shares with User B (B@example.com)
    ↓
User B receives access notification
    ↓
User B can view, simulate, and modify
    ↓
Changes saved to shared project
```

---

## Project Management

### Features
- **Create Projects**: Start new quantum circuit projects
- **Organize Circuits**: Group related circuits together
- **Metadata Tracking**: Track creation date, modifications, qubit count
- **Quick Actions**: Open, delete, or duplicate projects

### Project Dashboard
Shows your projects in a grid view with:
- Project name
- Creation date
- Last modified date
- Number of qubits
- Number of gates in circuit

### Creating a Project
1. Go to "My Projects" dashboard
2. Enter project name in text field
3. Click "Create" button
4. Project appears in your library
5. Click "Open" to start building

### Project Information
- **Created**: Date project was first created
- **Last Modified**: Date of most recent changes
- **Qubits**: Total qubits in the circuit
- **Gates**: Total gates placed in the circuit

---

## Cloud Integration

### IBM Quantum Support (Future Implementation)

QuantCloud will support running circuits on IBM Quantum hardware:

#### Features
- **Real Hardware Access**: Run on actual quantum processors
- **Higher Qubit Count**: Access to larger quantum systems
- **Cloud Backends**: Multiple backend options
- **Job Queue**: Manage submission queue

#### Setup (When Available)
```python
# Will require IBM Quantum credentials
IBMQ_TOKEN = "your_ibm_quantum_api_token"
IBMQ_BACKEND = "ibm_quantum_backend_name"
```

#### Usage Flow
```
1. Build circuit in QuantCloud
2. Select "Run on IBM Quantum Hardware"
3. Choose backend and optimization level
4. Circuit sent to cloud queue
5. Results retrieved when processed
6. Download results for analysis
```

#### Supported Backends
- `simulator_statevector`: Accurate simulation
- `simulator_mps`: MPS-based simulation
- Real hardware backends (5-127 qubits)

---

## Authentication

### Features
- **Secure Login**: Sign up/login with email or Google
- **User Profiles**: Maintain personal project library
- **Session Management**: Auto-login on return
- **Privacy**: Personal circuits private by default

### Authentication Flow

#### Sign Up
```
1. Click "Sign Up" in Authentication section
2. Enter email and password
3. Or continue with Google
4. Verify email (if required)
5. Access QuantCloud dashboard
```

#### Sign In
```
1. Return to login page
2. Enter credentials or use Google
3. Automatically redirected to dashboard
4. Access all saved projects
```

#### Security
- Passwords encrypted with Supabase Auth
- Google OAuth for secure social login
- Session tokens managed automatically
- HTTPS for all communications

---

## API Integration

### Backend Endpoints

#### Create Circuit
```http
POST /circuits/create
Content-Type: application/json

{
  "name": "Bell State",
  "num_qubits": 2,
  "gates": [["H"], ["CNOT"]]
}
```

#### Simulate Circuit
```http
POST /circuits/simulate
Content-Type: application/json

{
  "circuit_id": "circuit_1",
  "shots": 1024
}
```

#### Explain Circuit
```http
POST /circuits/explain
Content-Type: application/json

{
  "name": "My Circuit",
  "num_qubits": 2,
  "gates": [["H"], ["Z"]]
}
```

#### Get Results
```http
GET /results/{result_id}
```

---

## Best Practices

### Building Circuits
1. **Start Simple**: Build with 1-2 qubits first
2. **Understand Gates**: Learn what each gate does before using
3. **Verify Results**: Compare simulations with known states
4. **Document**: Use project names and descriptions

### Simulation
1. **Run Multiple Times**: Average results over several runs
2. **Adjust Shots**: Higher shots = more accurate probabilities
3. **Compare Backends**: See differences between simulators

### Collaboration
1. **Share Early**: Get feedback on circuit designs
2. **Document Intent**: Explain what the circuit is supposed to do
3. **Version Control**: Name circuits with versions (v1, v2)

---

## Troubleshooting

### Circuit Won't Run
- Check qubit count matches gates
- Ensure CNOT control qubit exists
- Verify backend is running

### Wrong Results
- Verify gate placement order
- Check qubit indices
- Compare with known quantum states

### Can't Share Circuits
- Verify recipient email is correct
- Check internet connection
- Ensure Supabase is configured

### Backend Connection Issues
- Verify backend server is running
- Check API URL in frontend config
- Review CORS settings

---

## Further Learning

### Quantum Computing Concepts
- [Qiskit Textbook](https://qiskit.org/textbook/)
- [IBM Quantum Composer](https://quantum-computing.ibm.com/)
- [Quantum Computing Wikipedia](https://en.wikipedia.org/wiki/Quantum_computing)

### Circuit Examples
- Bell states (entanglement)
- GHZ states (3-qubit entanglement)
- Deutsch algorithm
- Grover's algorithm basics

### Resources
- Qiskit Documentation
- IBM Quantum documentation
- Quantum computing research papers

---

For more information or issues, please refer to the main [README.md](../README.md) or [SETUP.md](../SETUP.md).
