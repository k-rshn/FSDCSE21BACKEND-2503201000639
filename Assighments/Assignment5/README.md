# Assignment 5 – Final MERN Stack Project: Study & Task Tracker

## Student Details
- **Roll Number:** 2503201000639
- **GitHub Repository:** `<Add your GitHub repo URL here>`
- **Live Deployment URL:** `<Add your live deployed URL here>`

## Description
A full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** Study & Task Tracker application that allows students to create, search, filter, complete, and delete tasks with persistent storage in MongoDB.

## Features
- Create tasks with title, description, category, and priority (`Low`, `Medium`, `High`).
- Mark tasks as completed or pending.
- Search tasks by title and filter by completion status (`All`, `Pending`, `Completed`).
- Live summary counters for Total, Completed, and Pending tasks.
- RESTful Express API backed by Mongoose and MongoDB.

## Technology Stack
- **Frontend:** React 18, Vite, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose

## Installation Steps
### 1. Backend
```bash
cd backend
npm install
# Copy .env.example to .env and configure MONGO_URI if needed
node server.js
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

## API Details
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Check server & DB status |
| GET | `/api/tasks` | List all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update task fields / toggle completion |
| DELETE | `/api/tasks/:id` | Delete a task |

## Screenshots
_Add screenshots of the running frontend and API testing here before submission._
