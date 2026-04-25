# 🚀 Primetrade Full-Stack Task Manager

![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)

Welcome to the **Primetrade Backend Assignment**! This project is a production-ready, scalable REST API built with Node.js and Express, coupled with a beautiful, responsive React frontend. 

It implements a complete authentication flow, role-based access control (RBAC), and a robust task management system.

---

## ✨ Key Features

### 🛡️ Backend & Security
- **Authentication**: Secure JWT-based login and registration.
- **Password Hashing**: `bcryptjs` is used to safely encrypt passwords before database storage.
- **Role-Based Access Control**:
  - `admin`: Can view, modify, and delete **all tasks** across the system.
  - `user`: Can only manage their **own tasks**.
- **Data Validation**: Strict input validation using `Zod` to prevent malformed requests.
- **Security Middlewares**: Integrates `helmet` for HTTP header security and `cors`.
- **API Documentation**: Fully documented API accessible via Swagger UI.

### 🎨 Frontend UI
- **Modern Design**: Designed using **Tailwind CSS v4** and beautiful icons from `lucide-react`.
- **Protected Routes**: Seamlessly handles authentication states, redirecting unauthenticated users.
- **Real-time Feedback**: Interactive toast notifications for all API interactions (success, errors).
- **Advanced Filtering**: Search tasks by text and filter them by status instantly.

---

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher recommended)
- **MongoDB** (running locally on `mongodb://127.0.0.1:27017` or via MongoDB Atlas)

---

## 🚀 Quick Start Guide

### 1️⃣ Database & Backend Setup

1. Open your terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install all necessary dependencies:
   ```bash
   npm install
   ```
3. *(Optional)* Update environment variables:
   The `backend/.env` file is already pre-configured. If you are using a cloud database like MongoDB Atlas, update the `MONGO_URI` variable:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/primetrade
   JWT_SECRET=supersecretkey123
   JWT_EXPIRE=30d
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   *You should see:* `MongoDB Connected` and `Server running on port 5000`.

### 2️⃣ Frontend Setup

1. Open a **second terminal window** and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install the React dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173` to explore the app!

---

## 📚 API Documentation

Once the backend server is running, the interactive API documentation is automatically generated.

🌐 **Access Swagger UI:** [http://localhost:5000/api-docs](http://localhost:5000/api-docs)

### Core Endpoints Overview
| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| `POST` | `/api/v1/auth/register` | Register a new user | Public |
| `POST` | `/api/v1/auth/login` | Login and receive JWT | Public |
| `GET`  | `/api/v1/auth/me` | Get current user info | Private |
| `GET`  | `/api/v1/tasks` | Get tasks | Private (User: Own, Admin: All) |
| `POST` | `/api/v1/tasks` | Create a new task | Private |
| `PUT`  | `/api/v1/tasks/:id` | Update a specific task | Private |
| `DELETE`| `/api/v1/tasks/:id` | Delete a specific task | Private |

---

## 📈 Scalability & Architecture Note

To ensure this monolithic application can scale to handle millions of requests, the following strategies would be implemented as traffic grows:

1. **Microservices Architecture:**
   - The current monolith can be cleanly decoupled into microservices (e.g., `Auth Service`, `Task Service`).
   - This allows us to scale services independently based on their specific CPU/Memory loads.

2. **Caching Layer (Redis):**
   - We would implement **Redis** to cache frequently requested, infrequently changing data (e.g., global task lists for admins, user profiles).
   - This drastically reduces the read load on the primary MongoDB database and improves API response times to milliseconds.

3. **Horizontal Scaling & Load Balancing:**
   - Because our API is completely **stateless** (using JWTs instead of server-side sessions), we can spin up multiple instances of the backend.
   - An AWS Application Load Balancer (ALB) or NGINX reverse proxy would sit in front of these instances to distribute traffic evenly.

4. **Database Optimization:**
   - **Indexing**: Creating compound indexes in MongoDB on frequently queried fields like `{ user: 1, status: 1 }` to optimize query execution.
   - **Sharding**: If the task collection grows beyond a single machine's capacity, MongoDB sharding allows data to be distributed across a cluster.

5. **Rate Limiting:**
   - Implementing `express-rate-limit` to protect public endpoints (like `/login` and `/register`) against brute-force attacks and DDoS.

---
*Developed for the Primetrade Backend Developer Intern Assignment.*
