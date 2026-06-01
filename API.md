# QuantCloud API Documentation

## Base URL
```
http://localhost:8000
```

## Authentication
Currently, the API uses CORS for frontend access. Future versions will implement:
- JWT tokens
- Supabase authentication
- API key support

## Endpoints

### Health Check

#### Get API Status
```http
GET /
```

**Response:**
```json
{
  "message": "Quantum Cloud Simulator Backend is running.",
  "version": "1.0"
}
```

---

### Circuits

#### Create Circuit
Create and store a new quantum circuit.

```http
POST /circuits/create
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Bell State",
  "num_qubits": 2,
  "gates": [
    ["H"],
    ["CNOT"]
  ]
}
```

**Response:**
```json
{
  "circuit_id": "circuit_1",
  "status": "created",
  "message": "Circuit 'Bell State' created successfully"
}
```

**Parameters:**
- `name` (string): Circuit name
- `num_qubits` (integer): Number of qubits (1-10+)
- `gates` (array of arrays): Gates per qubit

**Supported Gates:**
- `H`: Hadamard
- `X`: Pauli-X
- `Z`: Pauli-Z
- `CNOT`: Controlled-NOT
- (Extendable)

---

#### List All Circuits
```http
GET /circuits
```

**Response:**
```json
{
  "circuits": [
    "circuit_1",
    "circuit_2"
  ],
  "total": 2
}
```

---

#### Get Circuit Details
```http
GET /circuits/{circuit_id}
```

**Response:**
```json
{
  "name": "Bell State",
  "gates": [
    ["H"],
    ["CNOT"]
  ],
  "num_qubits": 2
}
```

---

### Simulation

#### Run Circuit Simulation
Simulate a quantum circuit using Qiskit Aer simulator.

```http
POST /circuits/simulate
Content-Type: application/json
```

**Request Body:**
```json
{
  "circuit_id": "circuit_1",
  "shots": 1024
}
```

**Response:**
```json
{
  "result_id": "result_1",
  "status": "completed",
  "counts": {
    "00": 512,
    "11": 512
  },
  "probabilities": {
    "00": 0.5,
    "11": 0.5
  }
}
```

**Parameters:**
- `circuit_id` (string): ID of circuit to simulate
- `shots` (integer): Number of measurement repetitions (default: 1024)

**Response Fields:**
- `result_id`: Unique ID for this simulation result
- `counts`: Raw measurement counts
- `probabilities`: Normalized probabilities (count/total_shots)
- `status`: "completed", "running", or "failed"

---

#### Get Simulation Results
```http
GET /results/{result_id}
```

**Response:**
```json
{
  "circuit_id": "circuit_1",
  "counts": {
    "00": 512,
    "11": 512
  },
  "shots": 1024,
  "probabilities": {
    "00": 0.5,
    "11": 0.5
  }
}
```

---

### AI Explanations

#### Get Circuit Explanation
Get AI-powered explanation of a quantum circuit.

```http
POST /circuits/explain
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Bell State Circuit",
  "num_qubits": 2,
  "gates": [
    ["H"],
    ["CNOT"]
  ]
}
```

**Response:**
```json
{
  "circuit_id": null,
  "explanation": "Circuit with 2 qubits:\n  q[0]: Hadamard gate creates superposition -> CNOT gate creates entanglement between qubits\n  q[1]: CNOT gate creates entanglement between qubits\n",
  "gates_summary": {
    "q[0]": ["H", "CNOT"],
    "q[1]": ["CNOT"]
  }
}
```

**Response Fields:**
- `explanation`: Detailed text explanation
- `gates_summary`: Gates for each qubit
- `circuit_id`: Null unless circuit was saved first

---

## Error Handling

### Error Response Format
```json
{
  "detail": "Error message describing what went wrong"
}
```

### Common Error Codes

| Code | Error | Cause |
|------|-------|-------|
| 400 | Bad Request | Invalid circuit data or parameters |
| 404 | Not Found | Circuit or result ID doesn't exist |
| 500 | Internal Server Error | Server processing error |

### Example Error Response
```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "detail": "Circuit not found"
}
```

---

## Examples

### Complete Workflow: Bell State

**Step 1: Create Circuit**
```bash
curl -X POST http://localhost:8000/circuits/create \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bell State",
    "num_qubits": 2,
    "gates": [["H"], ["CNOT"]]
  }'
```

Response: `{"circuit_id": "circuit_1", "status": "created"}`

**Step 2: Simulate**
```bash
curl -X POST http://localhost:8000/circuits/simulate \
  -H "Content-Type: application/json" \
  -d '{
    "circuit_id": "circuit_1",
    "shots": 1000
  }'
```

Response:
```json
{
  "result_id": "result_1",
  "status": "completed",
  "counts": {"00": 500, "11": 500},
  "probabilities": {"00": 0.5, "11": 0.5}
}
```

**Step 3: Get Explanation**
```bash
curl -X POST http://localhost:8000/circuits/explain \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bell State",
    "num_qubits": 2,
    "gates": [["H"], ["CNOT"]]
  }'
```

---

## Frontend Integration

### JavaScript/TypeScript Example

```typescript
// Create circuit
const createCircuit = async (name: string, qubits: number, gates: string[][]) => {
  const response = await fetch('http://localhost:8000/circuits/create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, num_qubits: qubits, gates })
  });
  return response.json();
};

// Simulate circuit
const simulate = async (circuitId: string, shots = 1024) => {
  const response = await fetch('http://localhost:8000/circuits/simulate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ circuit_id: circuitId, shots })
  });
  return response.json();
};

// Get explanation
const explain = async (name: string, qubits: number, gates: string[][]) => {
  const response = await fetch('http://localhost:8000/circuits/explain', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, num_qubits: qubits, gates })
  });
  return response.json();
};
```

---

## Rate Limiting & Quotas

Currently, there are no rate limits. Future versions will implement:
- Simulation time limits
- Qubit count limits
- Request throttling per user
- Cloud hardware access quotas

---

## Future Enhancements

### Planned Endpoints
- `DELETE /circuits/{circuit_id}` - Delete circuit
- `PUT /circuits/{circuit_id}` - Update circuit
- `POST /circuits/optimize` - Optimize circuit
- `POST /circuits/transpile` - Transpile to backend-specific gates
- `POST /circuits/run-cloud` - Run on IBM Quantum hardware
- `GET /backends` - List available backends

### Planned Features
- Authentication/Authorization
- User project management
- Collaborative editing via WebSocket
- Circuit versioning
- Advanced visualization endpoints
- Circuit templates library

---

## Support & Issues

For issues or questions:
1. Check the [README.md](../README.md)
2. Review [FEATURES.md](../FEATURES.md)
3. Check backend logs
4. Report issues with API response examples

---

**Last Updated:** May 19, 2026
