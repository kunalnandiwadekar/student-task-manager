# Student Task Manager

A full-stack task management web application built as part of a Full Stack Developer internship task.  
It demonstrates complete CRUD functionality with MongoDB persistence and a React frontend.

## 📋 Table of Contents
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Setup Instructions](#%EF%B8%8F-setup-instructions)
- [Environment Variables](#-environment-variables)
- [Running the Application](#-running-the-application)
- [Author](#-author)

## 🚀 Features

- **Task Management**: Add, view, update, and delete tasks
- **Priority Levels**: Categorize tasks as Low, Medium, or High priority
- **Task Status**: Mark tasks as completed or pending
- **Filtering**: Filter tasks by status (All/Pending/Completed)
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Updates**: Changes are reflected immediately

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

```
student-task-manager/
├── backend/
│   ├── data/
│   │   └── tasks.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── tasks.js
│   ├── .env
│   ├── .gitignore
│   └── server.js
├── frontend/
│   ├── node_modules/
│   ├── public/
│   │   └── vite.svg
│   └── src/
│       ├── assets/
│       ├── App.css
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
```

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB Atlas account or local MongoDB instance

### 1️⃣ Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables (see [Environment Variables](#-environment-variables))

4. Start the backend server:
   ```bash
   node server.js
   ```

### 2️⃣ Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## 🔑 Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
NODE_ENV=development
```

## 🚀 Running the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

## 👤 Author
**Kunal Nandiwadekar**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com
