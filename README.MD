# Assignment Management System – Backend

This repository contains the **backend application** of the Assignment Management System, built using **Node.js** and **Express.js**.  
It provides secure RESTful APIs for authentication, role-based access control, assignment workflow management, and student submissions.

---

## 🚀 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt.js
- dotenv

---

## 🔐 Authentication & Authorization

- Single authentication system for **Teachers** and **Students**
- JWT-based authentication
- Role-based authorization middleware
- Secure password hashing using bcrypt
- Protected APIs for teacher-only and student-only access

---

## 👤 User Roles

- **Teacher**
- **Student**

---

## 🧠 Assignment Workflow

Assignments follow a strict workflow lifecycle:
Draft → Published → Completed

### Workflow Rules

- **Draft**
  - Can be edited and deleted
- **Published**
  - Visible to students for submission
  - Cannot be deleted
- **Completed**
  - Locked and cannot be modified or reverted

---

## 📘 API Features

### 🔑 Authentication APIs

- User signup (Teacher / Student)
- User login
- Get logged-in user profile

---

### 👨‍🏫 Teacher APIs

- Create assignment (default status: Draft)
- Update assignment details and status
- Delete assignments in Draft state only
- Get all assignments with optional status filtering
- View all student submissions for an assignment
- Mark student submissions as reviewed
- View assignment analytics (submission count per assignment)

---

### 🎓 Student APIs

- Get all published assignments
- View assignment details
- Submit assignment answer (only once per assignment)
- View own submissions

---

## 🔐 Security Measures

- JWT verification middleware for all protected routes
- Role-based authorization checks
- Server-side input validation
- Prevention of unauthorized access to sensitive resources

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory and add:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=1d
```

## Setup & Run Locally

# Install dependencies

npm install

# Start development server

npm run dev

# The server will run on:

http://localhost:4000
