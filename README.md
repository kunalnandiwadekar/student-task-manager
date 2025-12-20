# Student Task Manager

It demonstrates complete CRUD functionality with MongoDB and a React frontend, fully deployed to production.

---

## 🌐 Live Project Links

- **Frontend (Live App):**  
https://student-task-manager-alpha.vercel.app/

- **Backend (API):**  
https://student-task-manager-backend-h7v8.onrender.com/

- **GitHub Repository:**  
https://github.com/kunalnandiwadekar/student-task-manager

---

## 📋 Table of Contents
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Setup Instructions](#-setup-instructions)
- [Environment Variables](#-environment-variables)
- [Running the Application](#-running-the-application)
- [Deployment](#-deployment)
- [Author](#-author)

---

## 🚀 Features

- **Task Management**: Add, view, update, and delete tasks
- **Priority Levels**: Categorize tasks as Low, Medium, or High priority
- **Task Status**: Mark tasks as completed or pending
- **Filtering**: Filter tasks by status (All / Pending / Completed)
- **Real-time Updates**: UI updates instantly after every action
- **Clean & Responsive UI**

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

---
## 📁 Project Structure

```text
student-task-manager/
├── backend/
│ ├── models/
│ │ └── Task.js
│ ├── routes/
│ │ └── tasks.js
│ ├── .env
│ └── server.js
├── frontend/
│ ├── public/
│ └── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── README.md
└── package.json
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- npm
- MongoDB Atlas account

---

### 1️⃣ Backend Setup

   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the backend directory:
   ```env
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

### Running Locally

1. Start the backend server:
   ```bash
   cd backend
   node server.js
   ```

2. In a new terminal, start the frontend:
   ```bash
   cd frontend
   npm run dev

---

🚀 Running the Application
- Frontend (Local): http://localhost:5173
- Backend API (Local): http://localhost:5000

---

☁️ Deployment

- Frontend deployed on Vercel
- Backend deployed on Render
- Database hosted on MongoDB Atlas
   All deployments are connected via environment variables and GitHub CI integration.

---

👤 Author

**Kunal Nandiwadekar**

-GitHub: https://github.com/kunalnandiwadekar
-LinkedIn: https://www.linkedin.com/in/kunal-nandiwadekar



