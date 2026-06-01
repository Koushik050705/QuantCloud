# QuantCloud - Quantum Circuit Simulator Platform

A full-stack, professional-grade quantum circuit simulation platform built with React, FastAPI, and Qiskit. Perfect for learning quantum computing, testing circuits, and collaborating with teams.

## 🌟 Key Features

### Core Simulation
- ✅ **Drag-and-Drop Circuit Builder** - Visual quantum circuit design with intuitive gates (Hadamard, Pauli-X, CNOT, Z)
- ✅ **Multi-Qubit Support** - Build circuits with 1, 2, 3+ qubits
- ✅ **Qiskit Integration** - Powerful quantum simulation engine
- ✅ **Real-Time Results** - Probability distributions and measurement outcomes
- ✅ **Bloch Sphere Visualization** - Single-qubit state representation

### Advanced Features
- ✅ **AI Circuit Assistant** - Get detailed explanations of quantum gates and circuit behavior
- ✅ **User Authentication** - Secure login/signup with Supabase
- ✅ **Project Management** - Save, organize, and manage quantum circuits
- ✅ **Collaboration Tools** - Share circuits with team members
- ✅ **Quantum-Themed UI** - Modern, visually attractive interface

### Future Features (Planned)
- 🔜 Cloud integration with IBM Quantum hardware
- 🔜 Public circuit gallery and examples
- 🔜 Advanced visualization (state vectors, density matrices)
- 🔜 Real-time collaboration with live cursor sharing
- 🔜 Circuit optimization suggestions

## 🏗️ Architecture

```
Frontend (React + TypeScript)
├── Circuit Builder (Drag & Drop)
├── Results Visualization (Plotly)
├── AI Explainer
├── Collaboration Panel
└── User Dashboard

Backend (FastAPI + Python)
├── Circuit Management API
├── Qiskit Simulation Engine
├── Result Storage
└── AI Explanation Engine

Database (Supabase)
├── User Authentication
├── Circuit Projects
├── Collaboration Data
└── Simulation Results
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- Python 3.8+
- Git

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Add your Supabase credentials to .env
npm start
```
Runs at `http://localhost:3000`

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Add your Supabase credentials to .env
uvicorn main:app --reload
```
Runs at `http://localhost:8000`

## 📚 Technologies

| Component | Technology |
|-----------|-----------|
| Frontend | React 19, TypeScript, React DnD |
| Backend | FastAPI, Python |
| Quantum Engine | Qiskit, Qiskit-Aer |
| Database | Supabase (PostgreSQL) |
| Visualization | Plotly |
| Authentication | Supabase Auth |

## 🔌 API Endpoints

### Circuits
- `POST /circuits/create` - Create a new circuit
- `GET /circuits` - List all circuits
- `GET /circuits/{id}` - Get circuit details
- `POST /circuits/simulate` - Run simulation
- `POST /circuits/explain` - Get AI explanation
- `GET /results/{id}` - Get simulation results

## 🎯 Core Quantum Concepts

### Superposition
A qubit can exist in multiple states simultaneously: |ψ⟩ = α|0⟩ + β|1⟩

### Entanglement
Two or more qubits become correlated, influencing each other's measurements.

### Gates
- **Hadamard (H)**: Creates superposition
- **Pauli-X (X)**: Bit flip operation
- **Pauli-Z (Z)**: Phase flip operation
- **CNOT**: Creates entanglement between qubits

## 📖 Usage Examples

### Building a Bell State (Entangled Pair)
1. Create 2-qubit circuit
2. Add Hadamard gate to qubit 0
3. Add CNOT gate with control=0, target=1
4. Run simulation - observe 50% |00⟩, 50% |11⟩ outcomes

### Building a GHZ State (3-qubit entanglement)
1. Create 3-qubit circuit
2. Add Hadamard to qubit 0
3. Add CNOT gates: 0→1, 0→2
4. Measure all qubits

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit changes (`git commit -am 'Add feature'`)
4. Push to branch (`git push origin feature/your-feature`)
5. Create a Pull Request

## 📝 Project Structure

```
QuantCloud/
├── frontend/               # React TypeScript application
│   ├── src/
│   │   ├── components/
│   │   │   ├── circuit/   # Circuit builder components
│   │   │   ├── results/   # Visualization components
│   │   │   ├── ai/        # AI explainer
│   │   │   ├── collaboration/ # Sharing & teamwork
│   │   │   └── dashboard/ # Project management
│   │   ├── App.tsx
│   │   └── supabaseClient.ts
│   └── package.json
├── backend/                # FastAPI application
│   ├── main.py            # Main API server
│   ├── supabase_config.py # Supabase integration
│   ├── requirements.txt
│   └── .env.example
├── supabase/              # Supabase configuration
├── README.md
├── SETUP.md              # Detailed setup instructions
└── .github/
    └── copilot-instructions.md
```

## 🔐 Security & Privacy

- All user data is encrypted in Supabase
- No quantum circuits are stored without user permission
- Optional Google authentication for privacy
- CORS configured for frontend-backend communication

## 📊 Features Comparison

| Feature | QuantCloud | IBM Quantum Composer | Quirk |
|---------|-----------|-------------------|-------|
| Drag-and-Drop Builder | ✅ | ✅ | ✅ |
| Multi-Qubit Support | ✅ | ✅ | ✅ |
| Visualization | ✅ (Plotly) | ✅ | ✅ |
| Collaboration | ✅ | ❌ | ❌ |
| AI Explanations | ✅ | ❌ | ❌ |
| Cloud Simulation | ✅ (Ready) | ✅ | ❌ |
| Open Source | ✅ | ❌ | ✅ |

## 🎓 Learning Resources

- [Qiskit Documentation](https://qiskit.org/documentation/)
- [IBM Quantum Composer](https://www.ibm.com/quantum/composer)
- [Quantum Computing Basics](https://en.wikipedia.org/wiki/Quantum_computing)

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👥 Authors

Created as an advanced full-stack quantum computing project showcasing:
- Quantum simulation and visualization
- Full-stack development skills
- Cloud integration capabilities
- Modern UI/UX design

## 🙋 Support

Need help? 
- Check [SETUP.md](SETUP.md) for setup issues
- Review the API documentation in backend/README.md
- Create an issue on GitHub

---

**QuantCloud** - Making quantum computing accessible to everyone. 🚀⚛️

