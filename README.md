# EduMint — Student Registration & Management Application

A full-stack **Student Registration & Management System** built with **React.js**, **Node.js**, **Express.js**, and **MySQL (TiDB Cloud)**, featuring a modern frosted-mint glassmorphic dashboard UI.

> **Internship Project** — Developed for **Codomax Digital Solutions & Beyond**  
> **Author:** [Kabilesh M](https://github.com/kabilesh21)

---

Live Website - [student-registration-management-app.vercel.app](https://student-registration-management-app.vercel.app/)

## Key Features

- **Overview Analytics**: Live enrollment KPIs, department distribution bars, and honor roll leaders.
- **Students Directory**: Search by name, Student ID, email, or department; filter by department and status (`Active`, `On Leave`, `Graduated`); inspect full student profiles; edit and delete records with confirmation.
- **Student Registration & Editing**: Controlled React form with field-level & submit validation, sequential Student ID suggestion (`STU-2026-XXX`), and duplicate ID/email protection (enforced both client-side and via MySQL `UNIQUE` constraints).
- **Attendance Tracker**: Daily attendance roll (`Present`, `Late`, `Absent`) with date selection and real-time counts.
- **Grades & GPA Leaderboard**: Academic standing tiers (`Dean's List 3.75+`, `Good Standing`, `Needs Advising`) and ranked GPA leaderboard.
- **Departments Directory**: Program-level enrollment & average GPA cards with one-click filtered navigation.
- **Academic Schedule**: Fall 2026 calendar milestones with category filters and custom event creation.
- **Reports & Export Center**: One-click **CSV** and **JSON** exports from live TiDB Cloud data plus automated registry integrity checks.
- **Responsive Design**: Adapts cleanly across desktop, tablet, and mobile viewports.

---

## Screenshots

### Students Directory
![Students Directory](docs/screenshots/students-directory.png)

### Student Registration
![Register Student](docs/screenshots/register-student.png)

### Attendance Tracker
![Attendance Tracker](docs/screenshots/attendance-tracker.png)

### Grades & GPA Leaderboard
![Grades Leaderboard](docs/screenshots/grades-leaderboard.png)

### Departments Directory
![Departments Directory](docs/screenshots/departments-directory.png)

### Academic Schedule
![Academic Schedule](docs/screenshots/academic-schedule.png)

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React 19, Vite, Lucide React, Custom CSS3 Glassmorphism |
| **Backend** | Node.js, Express.js, CORS, Dotenv |
| **Database** | MySQL / TiDB Cloud (`mysql2/promise` with TLS) |
| **Deployment** | Vercel (Static SPA + Serverless Functions in `api/index.js`) |

---

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check API server and TiDB/MySQL database connectivity |
| `GET` | `/api/students` | Retrieve all students (supports `?search=`, `?department=`, `?status=`) |
| `GET` | `/api/students/:id` | Retrieve a single student by numeric `id` or `studentId` |
| `POST` | `/api/students` | Register a new student with server-side validation |
| `PUT` | `/api/students/:id` | Update an existing student record |
| `DELETE` | `/api/students/:id` | Delete a student record |

