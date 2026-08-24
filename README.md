# CSE230-Task-Manager
# TaskFlow - MERN Task Manager Application

TaskFlow is a full-stack MERN application built for CSE230. It features user registration, authentication via JWT, and full CRUD operations for managing tasks with due dates.

## Tech Stack
- **Frontend:** React (Vite), React Router DOM
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JSON Web Tokens (JWT), BCrypt password hashing

## Features
- User Registration & Login with secure password hashing
- Protected Dashboard routes requiring authentication
- Task creation with title and mandatory due date
- Task deletion and real-time list updates

## Getting Started

### 1. Backend Setup
```bash
cd backend
npm install
npm start
Runs on http://localhost:5000

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
Runs on http://localhost:5173

### **Push to GitHub**

Save the file (**`Ctrl + S`**), open your terminal, and run:

```bash
git add README.md
git commit -m "Update root README documentation"
git push origin main
