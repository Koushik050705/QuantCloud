# How to Run QuantCloud

## Prerequisites
- Node.js 16+ installed
- Python 3.8+ installed
- Git

## Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   
   Add your Supabase credentials:
   ```
   REACT_APP_SUPABASE_URL=your_supabase_url
   REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Start the development server:
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

## Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a Python virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - **Windows:**
     ```bash
     venv\Scripts\activate
     ```
   - **Mac/Linux:**
     ```bash
     source venv/bin/activate
     ```

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   
   Add your Supabase credentials:
   ```
   SUPABASE_URL=your_supabase_url
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

6. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```
   The backend will run at `http://localhost:8000`

## Running Both Simultaneously

Open two terminals:

**Terminal 1 (Frontend):**
```bash
cd frontend
npm start
```

**Terminal 2 (Backend):**
```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
uvicorn main:app --reload
```

## Features Available

- **Circuit Builder:** Drag and drop gates to create quantum circuits
- **Authentication:** Sign up/login with Supabase (Google provider)
- **Circuit Serialization:** Build circuits and prepare for backend simulation
- **Quantum-Themed UI:** Visually attractive interface with quantum elements

## Next Steps

- Set up Supabase project at https://supabase.com/
- Configure backend API endpoints for circuit simulation
- Integrate Qiskit for quantum circuit execution
- Add results visualization components
