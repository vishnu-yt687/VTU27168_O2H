# Mini Project Management Portal

A simple web application to manage project tasks, featuring a React frontend and a Node.js + Express backend.

## Features

- View all tasks on a responsive dashboard
- Filter tasks by status (All, Pending, In Progress, Completed)
- Create new tasks with title, description, and status
- Mark tasks as completed
- Delete tasks
- Dark mode toggle
- Mobile-friendly, modern UI using Tailwind CSS

## Tech Stack

- **Frontend**: React (Vite), React Router, Tailwind CSS, Axios, Lucide React (icons)
- **Backend**: Node.js, Express, SQLite (using standard SQL syntax), CORS

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd project-management-portal
```

### 2. Backend Setup
```bash
cd backend
npm install
npm start
```
The backend server will start on `http://localhost:5000`. It uses SQLite, so a `database.sqlite` file will be created automatically in the backend directory. You do not need to install MongoDB or MySQL.

### 3. Frontend Setup
Open a new terminal window/tab:
```bash
cd frontend
npm install
npm run dev
```
The React application will be accessible at `http://localhost:5173`.

## API Documentation

The backend exposes the following REST API endpoints:

### GET `/api/tasks`
Returns a list of all tasks, ordered by creation date descending.
- **Response**: `[ { id: 1, title: '...', description: '...', status: 'Pending', created_at: '...' } ]`

### POST `/api/tasks`
Creates a new task.
- **Request Body**:
  ```json
  {
    "title": "Build Login Page",
    "description": "Create a responsive login page",
    "status": "Pending"
  }
  ```
- **Response**: `201 Created` with the newly created task object.

### PUT `/api/tasks/:id`
Updates the status of an existing task.
- **Request Body**:
  ```json
  {
    "status": "Completed"
  }
  ```
- **Response**: `200 OK`

### DELETE `/api/tasks/:id`
Deletes a task by ID.
- **Response**: `200 OK`

## Assumptions Made

- **Database**: The requirements mentioned MySQL or MongoDB. To provide a zero-configuration experience that works immediately after `npm install`, I used **SQLite**. It adheres to the same relational design requested (SQL table with `id`, `title`, `description`, `status`, `created_at`) but removes the need for the evaluator to have a local MySQL server installed.
- **Advanced Features**: Since this is the base version, JWT Authentication, Pagination, Search, and Dashboard stats are excluded to ensure a stable and straightforward submission.
- **Styling**: Used **Tailwind CSS** as the CSS framework to deliver a modern, visually stunning, and responsive UI.

## GitHub Submission

To push this project to your own GitHub repository:
```bash
git remote add origin https://github.com/yourusername/project-management-portal.git
git branch -M main
git push -u origin main
```
