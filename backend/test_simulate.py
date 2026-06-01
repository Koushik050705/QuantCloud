import requests
import time

API = "http://localhost:8000"

# Simple 2-qubit Bell circuit
payload = {
    "name": "test_bell",
    "num_qubits": 2,
    "gates": [["H", "CNOT"], []]
}

print("Creating circuit...")
resp = requests.post(f"{API}/circuits/create", json=payload)
print(resp.status_code, resp.text)
resp.raise_for_status()

circuit = resp.json()
print("Created:", circuit)

print("Simulating circuit...")
sim_resp = requests.post(f"{API}/circuits/simulate", json={"circuit_id": circuit['circuit_id'], "shots": 1024})
print(sim_resp.status_code, sim_resp.text)
if sim_resp.ok:
    print("Simulation result:", sim_resp.json())
else:
    print("Simulation failed; check backend logs and error detail above.")

# optional: fetch results if result_id provided
try:
    result_id = sim_resp.json().get('result_id')
    if result_id:
        r = requests.get(f"{API}/results/{result_id}")
        print('Fetched result:', r.json())
except Exception:
    pass
