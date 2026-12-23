# TaskFlow — Project & Task Management Workspace

TaskFlow is a full-stack MERN application designed to help users organize projects, manage tasks, track progress, and monitor their work through a centralized dashboard.

It provides a clean, responsive workspace with secure authentication, project and task management, dashboard analytics, and light/dark theme support.

## Features

### Authentication
- User registration and login.
- Secure password hashing using bcryptjs.
- JWT-based authentication with HTTP-only cookies.
- Session persistence across page refreshes.
- Protected application routes.
- Logout functionality.

### Project Management
- Create, view, edit, and delete projects.
- Organize projects with descriptions and colors.
- View task counts associated with projects.
- Confirmation before destructive actions.

### Task Management
- Create, view, edit, and delete tasks.
- Associate tasks with projects.
- Set task priorities and deadlines.
- Update task statuses.
- Filter tasks by project, status, and priority.
- Search tasks.

### Dashboard
- Overview of project and task statistics.
- Task status distribution.
- Task priority distribution.
- Project-wise task distribution.
- Recent task activity.

### User Experience
- Responsive layout for desktop, tablet, and mobile.
- Light and dark themes.
- Persistent theme preference.
- Loading, empty, validation, and error states.
- Retry support for recoverable network errors.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite |
| Routing | React Router |
| Styling | CSS |
| Charts | Recharts |
| Icons | Lucide React |
| API Communication | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs, HTTP-only cookies |
| Security | Helmet, CORS, Express Rate Limit |
| Testing | Node.js Test Runner, Supertest |

## Project Architecture

TaskFlow follows a separated frontend and backend structure.

TaskFlow follows a separated frontend and backend structure.

```text
TaskFlow/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── app/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   │   └── api.test.js
│   └── package.json
│
├── screenshots/
│   ├── 01-dashboard-overview.png
│   ├── 02-dashboard-analytics.png
│   ├── 03-projects-overview.png
│   ├── 04-tasks-overview.png
│   ├── 05-tasks-details.png
│   ├── 06-task-filters.png
│   ├── 07-create-task.png
│   ├── 08-settings.png
│   └── 09-login.png
│
├── .env.example
├── .gitignore
└── README.md
```

### Backend organization

- `config/` — Database configuration.
- `middleware/` — Authentication and centralized error handling.
- `models/` — User, project, and task database models.
- `routes/` — Authentication, project, and task API routes.
- `tests/` — Backend API integration tests.

### Frontend organization

- `api/` — API communication.
- `app/` — Application setup and shared application-level logic.
- `components/` — Reusable UI components.
- `features/` — Feature-specific application modules.
- `hooks/` — Reusable React hooks.
- `assets/` — Static assets.

## Getting Started

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB database (local or MongoDB Atlas)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Ayeshafirdous5/TaskFlow.git
cd TaskFlow
```

### 2. Configure environment variables

Create the server environment file using the provided example.

From the project root, run:

```powershell
Copy-Item .env.example server/.env
```

Update `server/.env` with your own configuration:

```env
MONGODB_URI=your_mongodb_uri
TEST_MONGODB_URI=your_test_mongodb_uri
JWT_SECRET=your_secure_jwt_secret
NODE_ENV=development
PORT=3000
CORS_ORIGIN=http://localhost:5173
COOKIE_SECURE=false
```

**Important:** Use your own database credentials and a strong JWT secret. Never commit your `.env` file or expose database credentials.

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Start the backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:3000`

### 5. Install frontend dependencies

Open another terminal from the project root:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

Open the frontend URL in your browser to access TaskFlow.

## Testing and Quality Checks

Run the backend integration tests:

```bash
cd server
npm test
```

Run frontend linting:

```bash
cd client
npm run lint
```

Create a production frontend build:

```bash
npm run build
```

The project was tested using browser-based workflow checks and backend API integration tests, including authentication, project and task operations, dashboard updates, theme persistence, responsive navigation, and error recovery.

## Screenshots

The following screenshots showcase TaskFlow's user interface and key application workflows.

### 1. Dashboard Overview

![Dashboard Overview](screenshots/01-dashboard-overview.png)

### 2. Dashboard Analytics

![Dashboard Analytics](screenshots/02-dashboard-analytics.png)

### 3. Project Management

![Projects Overview](screenshots/03-projects-overview.png)

### 4. Task Management

![Tasks Overview](screenshots/04-tasks-overview.png)

![Task Details](screenshots/05-tasks-details.png)

### 5. Task Filtering and Search

![Task Filters](screenshots/06-task-filters.png)

### 6. Task Creation

![Create Task](screenshots/07-create-task.png)

### 7. Workspace Settings

![Settings](screenshots/08-settings.png)

### 8. User Authentication

![Login](screenshots/09-login.png)


## AI-Assisted Development

AI development tools were used to support project planning, implementation, debugging, and development verification.

### Code0 Usage

Code0 was used during the initial planning stage of TaskFlow to create and approve an implementation plan for the MERN application.

The approved plan covered:

1. **Project Architecture and Planning**
   - Defined the frontend and backend structure.
   - Prioritized authentication, project management, task management, and dashboard functionality.
   - Identified must-have features, optional improvements, and out-of-scope features.

2. **Authentication Design**
   - Planned JWT-based authentication using HTTP-only cookies.
   - Considered cookie security, CORS configuration, and protected routes.
   - Chose a simple authentication approach without refresh-token complexity.

3. **Database and Authorization Design**
   - Planned MongoDB models for users, projects, and tasks.
   - Established project ownership and task-project relationships.
   - Defined owner-based access control for project and task operations.

4. **API Design**
   - Planned REST API endpoints for authentication, projects, and tasks.
   - Selected PATCH for partial task updates, including status and priority changes.
   - Included centralized error handling and input validation in the implementation plan.

5. **Implementation and Verification Planning**
   - Identified the initial backend and frontend files required.
   - Outlined practical verification steps for authentication, CRUD operations, and application workflows.

**Independent Verification:** The implementation was subsequently developed and checked through API integration tests, frontend linting and production builds, and manual browser-based workflow testing.


## Future Improvements

- Deployment and production configuration.
- Additional workspace productivity features.
- Further automated frontend testing.

## Author

**Ayesha Firdous**
