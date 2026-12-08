# EduTrack – Student Learning & Performance Management System

EduTrack is a web-based Student Learning and Performance Management System designed to help educational institutions manage academic activities through three role-based interfaces: Admin, Teacher, and Student.

The platform aims to simplify academic administration, improve communication, and make student learning progress easier to monitor.

## Key Features

- Role-based login authentication.
- Separate dashboards for Admin, Teachers, and Students.
- Role-based dashboard redirection.
- Logout functionality.
- MySQL database connectivity.
- Student, teacher, and course management structure.
- Academic performance and attendance management interface.

## Technology Stack

### Frontend
- React 19
- React Router
- Vite
- HTML, CSS, JavaScript

### Backend
- Node.js
- Express.js
- MySQL2
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- CORS

### Database
- MySQL

### Development Tools
- Visual Studio Code
- MySQL Workbench
- Postman
- Git and GitHub

## Project Structure

```text
EduTrack/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   │   └── authRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- MySQL Server
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/Acharypratibha/EduTrack.git
cd EduTrack
```

### 2. Set Up the Database

1. Open MySQL Workbench.
2. Create a database named `edutrack`.
3. Create the required tables according to the project's ER diagram.
4. Ensure that MySQL Server is running.

The database includes tables for Users, Students, Teachers, Courses, Enrolments, Attendance, Assignments, Submissions, and Marks.

### 3. Configure Backend Environment Variables

Navigate to the backend folder:

```bash
cd backend
```

Create a `.env` file inside the `backend` folder and configure your local database credentials:

```env
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=edutrack
DB_PORT=3306
PORT=5000
```

Replace the example values with your own local MySQL configuration.

**Important:** Never upload your `.env` file or database credentials to GitHub.

### 4. Install Backend Dependencies

From the `backend` folder, run:

```bash
npm install
```

### 5. Start the Backend Server

```bash
npm run dev
```

The backend server runs at:

`http://localhost:5000`

Health-check endpoint:

`GET http://localhost:5000/api/health`

### 6. Install Frontend Dependencies

Open a second terminal at the project root and run:

```bash
cd frontend
npm install
```

### 7. Start the Frontend Application

```bash
npm run dev
```

The frontend development server runs at:

`http://localhost:5173`

Open this URL in your browser to access EduTrack.

## Application Routes

| Page | Route |
|---|---|
| Landing Page | `/` |
| Login Page | `/login` |
| Admin Dashboard | `/admin` |
| Teacher Dashboard | `/teacher` |
| Student Dashboard | `/student` |

## Database Design

The EduTrack database contains the following planned tables:

- Users
- Students
- Teachers
- Courses
- Enrolments
- Attendance
- Assignments
- Submissions
- Marks

The database relationships are documented in the project's ER Diagram.

## Future Improvements

- Complete CRUD operations for academic records.
- Attendance and assignment management integration.
- Student performance reports and visual analytics.
- Timetable and event management.
- CSV data import and PDF report generation.
- Deployment of frontend and backend.

## Project Information

**Project Name:** EduTrack  
**Project Type:** Student Learning & Performance Management System  
**Internship:** ImpactX Global – Aether Cohort 03  
**Repository:** https://github.com/Acharypratibha/EduTrack

