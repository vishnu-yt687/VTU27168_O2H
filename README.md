# Mini Project Management Portal

A full-stack web application to manage project tasks, featuring a React frontend, Node.js + Express backend, and a MySQL database.

## Advanced Features Implemented
- **JWT Authentication**: Secure User Registration and Login.
- **Task Isolation**: Users can only see and manage their own tasks.
- **Search & Pagination**: Find tasks by keyword and navigate through pages.
- **Sorting**: Order tasks by newest or oldest.
- **Dashboard Stats**: Real-time counter of Total, Pending, and Completed tasks.
- **Unit Testing**: Complete backend test suite using Jest and Supertest.

## Tech Stack
- **Frontend**: React (Vite), React Router, Tailwind CSS (via CDN for stability), Axios
- **Backend**: Node.js, Express, MySQL2, JSONWebToken, BcryptJS
- **Testing**: Jest, Supertest

## Setup Instructions

### 1. Database Setup (MySQL)
1. Open **MySQL Workbench** or your preferred SQL client.
2. Open the `setup.sql` file located in the root directory.
3. Run the script to create the `project_portal` database and the `users` and `tasks` tables.

### 2. Backend Setup
```bash
cd backend
npm install
```
Next, verify the `backend/.env` file. Update `DB_HOST`, `DB_USER`, and `DB_PASSWORD` if your local MySQL setup differs from the default `root`/`password`.

Start the server:
```bash
node server.js
```

### 3. Frontend Setup
Open a new terminal window/tab:
```bash
cd frontend
npm install
npm run dev
```
The React application will be accessible at `http://localhost:5173`.

## Running Unit Tests
To run the automated backend tests:
```bash
cd backend
npm test
```

## Repository
This repository is published at https://github.com/vishnu-yt687/VTU27168_O2H

## Quick Start
- Clone the repo:

```bash
git clone https://github.com/vishnu-yt687/VTU27168_O2H.git
```
- Follow the Backend and Frontend setup sections above to run the project locally.

