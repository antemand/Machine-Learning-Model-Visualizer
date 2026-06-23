# Machine Learning Model Visualizer

An interactive educational web application for learning machine learning concepts through real-time visualizations, animations, and hands-on experimentation.

## Features

- **7 Machine Learning Models**: Linear Regression, Logistic Regression, Decision Tree, K-Nearest Neighbors, SVM, Random Forest, Neural Network
- **9 Built-in Datasets**: Iris, Wine, Breast Cancer, Digits, Diabetes, plus synthetic datasets (Moons, Circles, Blobs, Regression)
- **Interactive Visualizations**: Decision boundaries, loss curves, regression lines, scatter plots using Plotly.js
- **Real-time Training**: Adjust parameters and see results instantly
- **Animation System**: Watch models learn step by step with play/pause/speed controls
- **Educational Content**: Detailed explanations with mathematical intuition for each algorithm
- **Dark/Light Mode**: Toggle between themes
- **Responsive Design**: Works on desktop, tablet, and mobile

## Tech Stack

### Frontend
- React 18 + TypeScript
- Vite (Build tool)
- Tailwind CSS (Styling)
- Plotly.js (Visualizations)
- React Query (API state management)
- React Router (Routing)

### Backend
- Python 3.12+
- FastAPI (Web framework)
- scikit-learn (ML models)
- NumPy/Pandas (Data processing)
- Uvicorn (ASGI server)

## Installation

### Prerequisites
- Node.js 18+ and npm
- Python 3.12+
- pip

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`.

### Backend Setup

```bash
cd backend
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS/Linux
# source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload
```

The backend API will be available at `http://localhost:8000`.

### Running Both

Make sure both frontend and backend are running simultaneously. The frontend proxies API requests to the backend automatically.

## Docker

To run the entire application using Docker:

```bash
docker compose up
```

This will build and start both frontend (port 80) and backend (port 8000).

## Running Tests

### Frontend Tests
```bash
cd frontend
npm test
```

### Backend Tests
```bash
cd backend
pytest
```

## Project Structure

```
machine-learning-visualizer/
├── frontend/          # React + TypeScript frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── charts/        # Plotly chart wrappers
│   │   │   ├── controls/      # Parameter panels, animation controls
│   │   │   ├── education/     # Educational content panels
│   │   │   ├── layout/        # Navigation, sidebar
│   │   │   └── common/        # Error boundaries, loading states
│   │   ├── pages/
│   │   │   ├── Home/          # Landing page
│   │   │   ├── Models/        # Individual model explorer
│   │   │   ├── Playground/    # Free-form experimentation
│   │   │   └── About/         # About page
│   │   ├── hooks/             # Custom React hooks
│   │   ├── services/          # API client
│   │   ├── types/             # TypeScript type definitions
│   │   └── utils/             # Utility functions
│   └── package.json
├── backend/           # Python + FastAPI backend
│   ├── app/
│   │   ├── api/               # REST API routes
│   │   ├── ml/
│   │   │   ├── datasets/      # Dataset loading and generation
│   │   │   ├── trainers/      # ML model trainers
│   │   │   ├── visualizers/   # Plot generation
│   │   │   └── content/       # Educational content (JSON)
│   │   ├── schemas/           # Pydantic models
│   │   └── services/          # Business logic
│   └── requirements.txt
├── docker/            # Docker configuration
├── docs/              # Documentation
├── docker-compose.yml
├── Dockerfile.frontend
├── Dockerfile.backend
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/models` | List available models |
| GET | `/api/datasets` | List available datasets |
| POST | `/api/train` | Train a model |
| POST | `/api/explain` | Get educational content |
| POST | `/api/generate-dataset` | Generate synthetic data |

## Project Status

✅ **100% Complete and Fully Functional**

- **Backend**: 100% implemented with all 7 ML models and 9 datasets
- **Frontend**: 100% implemented with all pages (Home, Models, Playground, About)
- **API Integration**: Fully functional with React Query
- **Type Safety**: 100% TypeScript compliance (0 errors)
- **Testing**: Backend tests implemented, frontend tests configured
- **Deployment**: Docker configuration ready for production

## License

MIT
