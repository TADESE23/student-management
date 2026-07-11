# Student Management System

A comprehensive, role-based Student Management System built using a **React** frontend and a **Node.js / Express** backend, backed by a **MySQL** database.

This project supports three distinct user roles (**Admin**, **Instructor**, and **Student**) with tailored dashboards, authentication flows, grade management, assignments, and file submissions.

---

## 🚀 Features

### 🔑 Authentication & Users
- **Secure Logins**: Role-based access control with JWT authentication.
- **Password Policies**: Inbuilt force password-reset mechanism on first login (`must_change_password`).
- **Profile Configuration**: Custom password change page for active users and password reset functions for admins.

### 👑 Admin Features
- Manage system entities: **Students**, **Instructors**, and **Departments**.
- Create and schedule **Courses** and assign instructors to them.
- Direct database query support for resetting student/instructor passwords.

### 👨‍🏫 Instructor Dashboard
- View assigned courses and active student enrollment counts.
- Create course-specific **Assignments** (supports document uploads).
- View student submissions and grade student assignments.

### 🎓 Student Portal
- Enroll in available courses.
- View and download course assignments.
- Submit completed assignments (file attachment support).
- View graded sheets and check GPA/performance reports.

---

## 🛠️ Tech Stack

- **Frontend**: React (Create React App), React Router v7, Axios, Recharts, Tailwind CSS.
- **Backend**: Node.js, Express.js, JWT, Multer (file management), Bcrypt (password hashing).
- **Database**: MySQL.

---

## ⚙️ Project Setup

### Prerequisites
- Node.js (v18+)
- MySQL Server

### 1. Database Configuration
Create a database named `stud_db` in MySQL and configure the connection details in the root `.env` file:

```env
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=stud_db
JWT_SECRET=your_jwt_signing_key
```

Make sure the mysql database is active and accessible locally.

### 2. Install Backend Dependencies & Start Server
From the root directory:
```bash
# Install dependencies
npm install

# Start Express server
node app.js
```
The server runs on [http://localhost:5500](http://localhost:5500).

### 3. Install Frontend Dependencies & Start App
From the `client` directory:
```bash
# Navigate to client
cd client

# Install dependencies
npm install

# Start React dev server
npm start
```
The app runs on [http://localhost:3000](http://localhost:3000).

---

## 🧪 Testing Integration
A comprehensive end-to-end integration test runner is included in the project to verify API endpoints:

```bash
# From the root directory, run:
node integrationTest.js
```
This tests core workflows including Auth registration, Student profile creation, Course assignment, Grading boundaries, Submissions, and Admin Cleanup.
