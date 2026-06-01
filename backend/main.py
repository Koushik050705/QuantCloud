from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import json
import os
import smtplib
from email.message import EmailMessage
from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister
from qiskit_aer import AerSimulator
from qiskit import transpile
import logging

logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger("quantcloud")
import numpy as np
from qiskit.quantum_info import Statevector, partial_trace

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage for circuits and results
circuits_db: Dict[str, Any] = {}
results_db: Dict[str, Any] = {}

# Pydantic models
class CircuitRequest(BaseModel):
    name: str
    gates: List[List[str]]  # gates per qubit
    num_qubits: int

class CircuitExecuteRequest(BaseModel):
    circuit_id: str
    shots: int = 1024

class CircuitShareRequest(BaseModel):
    email: str
    name: str
    circuit: List[List[str]]
    num_qubits: int

class SMTPTestRequest(BaseModel):
    to_email: str

@app.get("/")
def read_root():
    return {"message": "Quantum Cloud Simulator Backend is running.", "version": "1.0"}

@app.post("/circuits/create")
def create_circuit(request: CircuitRequest):
    """Create and store a quantum circuit"""
    try:
        circuit_id = f"circuit_{len(circuits_db) + 1}"
        circuits_db[circuit_id] = {
            "name": request.name,
            "gates": request.gates,
            "num_qubits": request.num_qubits,
        }
        return {"circuit_id": circuit_id, "status": "created", "message": f"Circuit '{request.name}' created successfully"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/circuits")
def list_circuits():
    """List all stored circuits"""
    return {"circuits": list(circuits_db.keys()), "total": len(circuits_db)}

@app.get("/circuits/{circuit_id}")
def get_circuit(circuit_id: str):
    """Get a specific circuit"""
    if circuit_id not in circuits_db:
        raise HTTPException(status_code=404, detail="Circuit not found")
    return circuits_db[circuit_id]

@app.post("/circuits/simulate")
def simulate_circuit(request: CircuitExecuteRequest):
    """Simulate a quantum circuit using Qiskit (delegates to run_simulation)."""
    try:
        result_payload = run_simulation(request.circuit_id, request.shots)
        if result_payload.get("error"):
            raise HTTPException(status_code=500, detail=result_payload["error"])
        return result_payload
    except HTTPException:
        raise
    except Exception as e:
        logger.exception("simulate_circuit unexpected error")
        raise HTTPException(status_code=400, detail=str(e))


def run_simulation(circuit_id: str, shots: int = 1024) -> Dict[str, Any]:
    """Core simulation logic separated so it can be called internally with debug tracing."""
    debug_steps: List[str] = []
    try:
        if circuit_id not in circuits_db:
            msg = "Circuit not found"
            logger.error(msg)
            return {"error": msg, "debug": debug_steps}

        circuit_data = circuits_db[circuit_id]
        num_qubits = circuit_data.get("num_qubits")
        debug_steps.append(f"Loaded circuit {circuit_id} with {num_qubits} qubits")

        if not isinstance(circuit_data.get("gates"), list) or len(circuit_data["gates"]) != num_qubits:
            msg = "Circuit gates format invalid or does not match num_qubits"
            logger.error(msg)
            debug_steps.append(msg)
            return {"error": msg, "debug": debug_steps}

        # Use integer number of classical bits to construct the circuit
        qc = QuantumCircuit(num_qubits, num_qubits)
        debug_steps.append("Initialized QuantumCircuit and ClassicalRegister")

        for qubit_idx, gates in enumerate(circuit_data["gates"]):
            debug_steps.append(f"Qubit {qubit_idx} gates: {gates}")
            for gate in gates:
                if gate == "H":
                    qc.h(qubit_idx)
                    debug_steps.append(f"Applied H on q{qubit_idx}")
                elif gate == "X":
                    qc.x(qubit_idx)
                    debug_steps.append(f"Applied X on q{qubit_idx}")
                elif gate == "Y":
                    qc.y(qubit_idx)
                    debug_steps.append(f"Applied Y on q{qubit_idx}")
                elif gate == "Z":
                    qc.z(qubit_idx)
                    debug_steps.append(f"Applied Z on q{qubit_idx}")
                elif gate == "S":
                    qc.s(qubit_idx)
                    debug_steps.append(f"Applied S on q{qubit_idx}")
                elif gate == "T":
                    qc.t(qubit_idx)
                    debug_steps.append(f"Applied T on q{qubit_idx}")
                elif gate == "SWAP" and qubit_idx < num_qubits - 1:
                    qc.swap(qubit_idx, qubit_idx + 1)
                    debug_steps.append(f"Applied SWAP on q{qubit_idx},q{qubit_idx+1}")
                elif gate == "CNOT" and qubit_idx < num_qubits - 1:
                    qc.cx(qubit_idx, qubit_idx + 1)
                    debug_steps.append(f"Applied CNOT control q{qubit_idx} target q{qubit_idx+1}")
                else:
                    debug_steps.append(f"Unknown or skipped gate '{gate}' at q{qubit_idx}")

        qc.measure(range(num_qubits), range(num_qubits))
        debug_steps.append("Added measurement operations")

        simulator = AerSimulator()
        try:
            transpiled = transpile(qc, simulator)
            debug_steps.append("Transpiled circuit for AerSimulator")
        except Exception as e:
            msg = f"Transpile error: {str(e)}"
            logger.exception(msg)
            debug_steps.append(msg)
            return {"error": msg, "debug": debug_steps}

        try:
            job = simulator.run(transpiled, shots=shots)
            result = job.result()
            counts = result.get_counts()
            debug_steps.append(f"Simulation completed, collected {sum(counts.values())} counts")
        except Exception as e:
            msg = f"Simulation error: {str(e)}"
            logger.exception(msg)
            debug_steps.append(msg)
            return {"error": msg, "debug": debug_steps}

        result_id = f"result_{len(results_db) + 1}"
        results_db[result_id] = {
            "circuit_id": circuit_id,
            "counts": counts,
            "shots": shots,
            "probabilities": {k: v / shots for k, v in counts.items()},
        }

        debug_steps.append(f"Stored result as {result_id}")

        return {
            "result_id": result_id,
            "status": "completed",
            "counts": counts,
            "probabilities": results_db[result_id]["probabilities"],
            "debug": debug_steps,
        }
    except Exception as e:
        logger.exception("Unexpected simulation failure")
        debug_steps.append(f"Unexpected error: {str(e)}")
        return {"error": str(e), "debug": debug_steps}


# Note: temporary server-side test endpoint removed. Use frontend UI or API directly to create/simulate circuits.

@app.get("/results/{result_id}")
def get_result(result_id: str):
    """Get simulation results"""
    if result_id not in results_db:
        raise HTTPException(status_code=404, detail="Result not found")
    return results_db[result_id]

def send_share_email(to_email: str, circuit_name: str, circuit: List[List[str]], num_qubits: int):
    smtp_host = os.getenv('SMTP_HOST')
    smtp_port = int(os.getenv('SMTP_PORT', '587'))
    smtp_user = os.getenv('SMTP_USER')
    smtp_password = os.getenv('SMTP_PASSWORD')
    from_email = os.getenv('EMAIL_FROM') or smtp_user or 'no-reply@quantcloud.local'

    if not smtp_host or not smtp_user or not smtp_password:
        msg = 'SMTP is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD in environment.'
        logger.error(msg)
        raise HTTPException(status_code=503, detail=msg)

    msg = EmailMessage()
    msg['Subject'] = f'QuantCloud Circuit Shared: {circuit_name}'
    msg['From'] = from_email
    msg['To'] = to_email
    msg.set_content(
        f"A quantum circuit was shared with you from QuantCloud.\n\n"
        f"Circuit name: {circuit_name}\n"
        f"Qubits: {num_qubits}\n"
        f"Circuit gates: {json.dumps(circuit, indent=2)}\n\n"
        "View and run this circuit in your QuantCloud workspace."
    )

    with smtplib.SMTP(smtp_host, smtp_port) as server:
        server.starttls()
        server.login(smtp_user, smtp_password)
        server.send_message(msg)


@app.post('/smtp/test')
def smtp_test(request: SMTPTestRequest):
    """Test SMTP configuration by sending a simple message to `to_email`."""
    try:
        smtp_host = os.getenv('SMTP_HOST')
        smtp_port = int(os.getenv('SMTP_PORT', '587'))
        smtp_user = os.getenv('SMTP_USER')
        smtp_password = os.getenv('SMTP_PASSWORD')
        from_email = os.getenv('EMAIL_FROM') or smtp_user or 'no-reply@quantcloud.local'

        if not smtp_host or not smtp_user or not smtp_password:
            return {"ok": False, "detail": "SMTP not configured. Check environment settings."}

        msg = EmailMessage()
        msg['Subject'] = 'QuantCloud SMTP Test'
        msg['From'] = from_email
        msg['To'] = request.to_email
        msg.set_content('This is a test email from QuantCloud to verify SMTP settings.')

        with smtplib.SMTP(smtp_host, smtp_port) as server:
            server.starttls()
            server.login(smtp_user, smtp_password)
            server.send_message(msg)

        return {"ok": True, "detail": f"Test email sent to {request.to_email}"}
    except Exception as e:
        logger.exception("SMTP test failed")
        raise HTTPException(status_code=500, detail=str(e))

@app.post('/circuits/share')
def share_circuit(request: CircuitShareRequest):
    try:
        send_share_email(request.email, request.name, request.circuit, request.num_qubits)
        return {
            'status': 'sent',
            'message': f'Circuit shared with {request.email}',
            'email': request.email,
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/circuits/explain")
def explain_circuit(request: CircuitRequest):
    """AI-powered explanation of a quantum circuit"""
    try:
        gates_summary = {}
        for qubit_idx, gates in enumerate(request.gates):
            gates_summary[f"q[{qubit_idx}]"] = gates

        explanations = {
            "H": "Hadamard gate creates superposition",
            "X": "Pauli-X gate (NOT gate) flips the qubit",
            "Y": "Pauli-Y gate applies a phase flip and bit flip combination",
            "Z": "Pauli-Z gate applies a phase flip",
            "S": "Phase-S gate introduces a quarter-turn phase shift",
            "T": "Phase-T gate introduces an eighth-turn phase shift",
            "SWAP": "SWAP gate exchanges the state of two qubits",
            "CNOT": "CNOT gate creates entanglement between qubits",
        }

        explanation = f"Circuit with {request.num_qubits} qubits:\n"
        for q, gates in gates_summary.items():
            if gates:
                gate_descriptions = [explanations.get(g, f"Unknown gate: {g}") for g in gates]
                explanation += f"  {q}: {' -> '.join(gate_descriptions)}\n"

        return {
            "circuit_id": None,
            "explanation": explanation,
            "gates_summary": gates_summary,
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post('/circuits/statevector')
def circuit_statevector(request: CircuitExecuteRequest):
    """Return the raw statevector and per-qubit Bloch vectors for a stored circuit."""
    try:
        if request.circuit_id not in circuits_db:
            raise HTTPException(status_code=404, detail="Circuit not found")

        circuit_data = circuits_db[request.circuit_id]
        num_qubits = circuit_data['num_qubits']

        # Build circuit without measurements
        qc = QuantumCircuit(num_qubits)
        for qubit_idx, gates in enumerate(circuit_data['gates']):
            for gate in gates:
                if gate == 'H':
                    qc.h(qubit_idx)
                elif gate == 'X':
                    qc.x(qubit_idx)
                elif gate == 'Y':
                    qc.y(qubit_idx)
                elif gate == 'Z':
                    qc.z(qubit_idx)
                elif gate == 'S':
                    qc.s(qubit_idx)
                elif gate == 'T':
                    qc.t(qubit_idx)
                elif gate == 'SWAP' and qubit_idx < num_qubits - 1:
                    qc.swap(qubit_idx, qubit_idx + 1)
                elif gate == 'CNOT' and qubit_idx < num_qubits - 1:
                    qc.cx(qubit_idx, qubit_idx + 1)

        simulator = AerSimulator()
        try:
            transpiled = transpile(qc, simulator)
            job = simulator.run(transpiled)
            result = job.result()
            sv = result.get_statevector()
        except Exception as e:
            logger.exception("Statevector simulation failed")
            raise HTTPException(status_code=500, detail=str(e))

        # Compute Bloch vectors per qubit
        bloch_list = []
        try:
            sv_obj = Statevector(sv)
            for q in range(num_qubits):
                # partial_trace returns DensityMatrix for subsystem
                rho = partial_trace(sv_obj, list(set(range(num_qubits)) - {q}))
                # rho is a DensityMatrix; get numpy data
                rho_mat = np.array(rho.data)
                # Pauli matrices
                X = np.array([[0, 1], [1, 0]], dtype=complex)
                Y = np.array([[0, -1j], [1j, 0]], dtype=complex)
                Z = np.array([[1, 0], [0, -1]], dtype=complex)
                bx = float(np.trace(rho_mat @ X).real)
                by = float(np.trace(rho_mat @ Y).real)
                bz = float(np.trace(rho_mat @ Z).real)
                bloch_list.append({"qubit": q, "bloch": {"x": bx, "y": by, "z": bz}})
        except Exception as e:
            logger.exception("Failed to compute Bloch vectors")
            raise HTTPException(status_code=500, detail=str(e))

        # Serialize complex statevector to list of [real, imag]
        sv_serial = [[float(c.real), float(c.imag)] for c in sv]

        return {"statevector": sv_serial, "bloch": bloch_list}
    except HTTPException:
        raise
    except Exception as e:
        logger.exception("circuit_statevector unexpected error")
        raise HTTPException(status_code=400, detail=str(e))
