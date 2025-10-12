# Visual AI Pipeline Editor

A React-based interactive tool for building AI pipelines: drag nodes from a palette, connect them with validation, and simulate execution with UI updates and logs. No real AI – frontend simulation only.

## Prerequisites

-   Node.js v16+
-   npm v8+ (or yarn).
-   Docker v20+ (for frontend containerization).
-   Python 3.8+ (for provided mock backend; optional if using Docker).

## Setup Instructions

### Local Development (Non-Docker)

1. Clone the repository:
2. Install frontend dependencies:
3. Run the provided mock backend (from interview task PDF):

-   Use app.py and Dockerfile in backend/ (or root):
-   Or build/run Dockerized backend:
-   API at http://127.0.0.1:8000/api/nodes (1s delay).

4. Start frontend:

-   App at http://localhost:3000.

### Dockerized Setup (Frontend Only – Recommended)

    Frontend is fully Dockerized for minimal setup. Backend uses the provided mock (Dockerized as per PDF).

1. Build and run frontend:

-   App at http://localhost:3000 (connects to backend on 8000).

2. With Backend (Provided Mock):

-   Run backend Docker (from PDF Dockerfile):
-   Then run frontend as above.

### Running Tests

Unit/integration tests for validation and execution:

-   Coverage: `npm test -- --coverage`.
-   100% pass; covers edge cases in connections and chains.

## Architecture and State Management

-   **Tech Stack**: React 19 (JS), React Flow for canvas (drag/connect), Bootstrap/MUI for UI, Axios for API.
-   **State Management**:
    -   `useState` for local (nodes, edges, logs, running flag).
    -   React Flow hooks for graph (useNodesState/useEdgesState).
    -   Context API (DataContext) for API data (loading/error).
    -   Callbacks for sync (e.g., handleNodesEdgesChange from CanvasArea to App).
-   **Flow**: API fetch → Drag/add nodes → Validate connect → Compute chains → Simulate execute with delays/status/logs.
-   **Structure**:
    -   `src/Components/`: UI (CanvasArea, NodePalette, etc.).
    -   `src/Context/`: DataContext.
    -   `src/functions/`: Utilities (nodeValidation, computeNodeChains).
    -   `backend/`: Provided mock (app.py, Dockerfile from task).

## Key Assumptions

-   Backend: Uses provided mock API on port:8000 .
-   Validation: Levels prevent cycles; one I/O per node.
-   Mobile: Center add on click.

## Limitations & Incomplete Features (Time Constraints)

-   Backend: Not custom; used provided mock/Dockerfile.
-   Testing: Minimal (validation/chains); no full E2E.
-   No TS: JS for speed.

Contact for questions. Thanks!
