# DeployPulse — Deployment Intelligence Platform

DeployPulse is a full-stack MERN application designed to manage software releases, simulate deployments, track deployment history, and monitor operational reliability.

It provides a centralized engineering workspace for monitoring release readiness, deployment outcomes, environment reliability, and application incidents.

## Features

### 1. Release Management
- Create, update, and manage application releases.
- Configure release versions and deployment environments.
- Maintain customizable release readiness checklists.
- Calculate readiness scores automatically.
- Validate release readiness before deployment.

### 2. Deployment Management
- Execute deployment simulations.
- Simulate deployment failures.
- Record successful and failed deployment attempts.
- Maintain deployment history in MongoDB.
- Track execution duration and deployment details.

### 3. Deployment Analytics
- Visualize successful and failed deployments.
- Analyze deployment trends over seven days.
- Compare deployment activity across environments.
- Review deployment history and outcomes.

### 4. Deployment Health Monitoring
- Calculate deployment success and failure rates.
- Monitor average deployment duration.
- Track deployment activity over the last seven days.
- Analyze reliability across Development, Staging, and Production.

### 5. Incident Management
- Create and track application incidents.
- Assign incident severity.
- Update incident status.
- Maintain resolution notes.
- View incident details.

### 6. Deployment Details
- View individual deployment attempts.
- Search deployment records.
- Filter deployments by status.
- Inspect timestamps, execution duration, and failure details.

## Technology Stack

**Frontend**
- React.js
- Vite
- React Router
- Recharts
- Lucide React

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MongoDB Atlas
- Mongoose

## Project Structure

```text
DeployPulse-MERN/
│
├── client/
│   └── src/
│       ├── components/
│       ├── layouts/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/AradhyaSinghal297/DeployPulse-MERN.git
cd DeployPulse-MERN
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 3. Start the backend

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 4. Configure the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

### Releases

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/releases` | Retrieve all releases |
| GET | `/api/releases/:id` | Retrieve a release |
| POST | `/api/releases` | Create a release |
| PUT | `/api/releases/:id` | Update a release |
| DELETE | `/api/releases/:id` | Delete a release |

### Deployments

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/deployments/:id` | Execute deployment simulation |

### Incidents

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/incidents` | Retrieve all incidents |
| GET | `/api/incidents/:id` | Retrieve an incident |
| POST | `/api/incidents` | Create an incident |
| PUT | `/api/incidents/:id` | Update an incident |
| DELETE | `/api/incidents/:id` | Delete an incident |

## Deployment Simulation

DeployPulse currently implements a simulated deployment workflow rather than deploying applications to actual cloud infrastructure.

The simulation includes:
- Deployment initialization.
- Application package preparation.
- Deployment health checks.
- Environment verification.
- Deployment finalization.

Failure simulation demonstrates deployment failure tracking, history management, and reliability analytics.

## Future Improvements

- Integration with real CI/CD pipelines.
- Automated cloud deployments.
- Role-based access control.
- Authentication and authorization.
- Real-time deployment notifications.
- Advanced incident audit trails.

## Author

Developed as a full-stack software engineering project using the MERN stack.

## AI Development Experience — Code0

The Code0 VS Code extension was used during the development process to assist with repository understanding and technical assessments.

### Documented Code0 Activities

**Activity 1 — Repository Architecture Understanding**
- Analysed the existing project structure.
- Identified frontend and backend responsibilities.
- Independently verified the repository structure in VS Code.

**Evidence:** [View Activity 1 — Repository Architecture Evidence](assessment-evidence/Code0/Activity-01-Repository-Architecture/Activity-01-Repository-Architecture.pdf)

**Activity 2 — Backend API Architecture and Quality Assessment**
- Reviewed API routes, controllers, models and services.
- Evaluated database integration, validation and error handling.
- Independently reviewed the findings against the backend source code.

**Evidence:** [View Activity 2 — Backend API Assessment](assessment-evidence/Code0/Activity-02-Backend-API-Assessment/Activity-02-Backend-API-Assessment.pdf)

**Activity 3 — Frontend Architecture and Code Quality Assessment**
- Reviewed React components, routing and application structure.
- Evaluated API integration, state management and maintainability.
- Independently verified the findings against the frontend implementation.

- **Evidence:** [View Activity 3 — Frontend Assessment](assessment-evidence/Code0/Activity-03-Frontend-Assessment/Activity-03-Frontend-Assessment.pdf)

### Usage Limitation

Further Code0-assisted activities were attempted but could not be completed because the organisation's monthly usage allowance had been exhausted. The limitation was documented, and guidance was requested from the assessment team.

Only the three successfully completed Code0 activities are documented here.

## Application Screenshots

### 1. Dashboard Overview
![Dashboard Overview](screenshots/dashboard-overview.png)

### 2. Deployment Analytics & Health
![Deployment Analytics and Health](screenshots/dashboard-details.png)

### 3. Deployment Health and Recent Activity
![Deployment Health and Recent Activity](screenshots/deployment-health-and-recent-activity.png)

### 4. Workspace Activity and Incident Tracking
![Workspace Activity and Incident Tracking](screenshots/workspace-activity-and-incident-tracking.png)

## Live Demo

**Live Application:** https://deploy-pulse-mern.vercel.app/

**GitHub Repository:** https://github.com/AradhyaSinghal297/DeployPulse-MERN

The application is deployed using Vercel (frontend), Render (backend), and MongoDB Atlas (database).
