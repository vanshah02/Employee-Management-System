# Employee Management System

A full-stack **Employee Management System (EMS)** built using the **MERN stack**. The application provides authentication, employee management, task assignment, task tracking, and role-based dashboards for administrators and employees.

## 🚀 Features

### 🔐 Authentication

* Admin and employee login
* JWT-based authentication
* Protected routes
* Forgot password functionality
* Reset password functionality
* Secure authentication middleware

### 👨‍💼 Admin Dashboard

* View employee information
* Add new employees
* Assign tasks to employees
* View all tasks
* Monitor task status
* Manage employee-related operations

### 👨‍💻 Employee Dashboard

* View assigned tasks
* View new tasks
* Track active tasks
* View completed tasks
* View failed tasks
* Update task status

### 📋 Task Management

* Create and assign tasks
* Task descriptions
* Task deadlines
* Task status tracking
* Active, completed, failed, and new task categories

### 📧 Email Functionality

* Password reset emails
* Custom email templates
* Email sending through backend services

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* JavaScript
* React Context API

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

### Other Tools

* Git & GitHub
* REST APIs
* ESLint

---

## 📁 Project Structure

```text
Employee-Management-System/
│
├── ems-backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── Admin.js
│   │   └── Employee.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   │
│   ├── utils/
│   │   ├── emailTemplates.js
│   │   └── sendEmail.js
│   │
│   ├── seed.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   ├── Dashboard/
│   │   ├── Other/
│   │   └── TaskList/
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── AuthProvider.jsx
│   │   └── TaskContext.jsx
│   │
│   ├── utils/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/vanshah02/Employee-Management-System.git
```

Move into the project directory:

```bash
cd Employee-Management-System
```

---

## 2. Install Frontend Dependencies

From the root project directory:

```bash
npm install
```

---

## 3. Install Backend Dependencies

Move into the backend directory:

```bash
cd ems-backend
```

Install dependencies:

```bash
npm install
```

---

## 4. Configure Environment Variables

Create a `.env` file inside the `ems-backend` folder.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
```

> **Important:** Never upload your `.env` file to GitHub. It contains sensitive credentials.

---

## 5. Start the Backend

Inside the `ems-backend` directory:

```bash
npm start
```

Or, if your backend uses a development script:

```bash
npm run dev
```

The backend will start on the configured server port.

---

## 6. Start the Frontend

Open another terminal and return to the project root:

```bash
cd ..
```

Then run:

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

Open that URL in your browser.

---

## 🔄 Application Flow

```text
                ┌─────────────────┐
                │      Login      │
                └────────┬────────┘
                         │
              ┌──────────┴──────────┐
              │                     │
              ▼                     ▼
       ┌─────────────┐       ┌─────────────┐
       │    Admin    │       │  Employee   │
       │  Dashboard  │       │  Dashboard  │
       └──────┬──────┘       └──────┬──────┘
              │                     │
              ▼                     ▼
       Manage Employees       View Assigned Tasks
              │                     │
              ▼                     ▼
        Create Tasks          Update Task Status
              │                     │
              └──────────┬──────────┘
                         ▼
                  Task Management
```

---

## 🔑 Authentication

The application uses **JWT (JSON Web Tokens)** for authentication.

The authentication flow is:

```text
User Login
    ↓
Backend validates credentials
    ↓
JWT Token Generated
    ↓
Token stored by client
    ↓
Protected API Requests
    ↓
Authentication Middleware
    ↓
Authorized User
```

---

## 📊 Task Status

Tasks are categorized into different states:

| Status    | Description                    |
| --------- | ------------------------------ |
| New       | Newly assigned task            |
| Active    | Task currently being worked on |
| Completed | Task successfully completed    |
| Failed    | Task marked as failed          |

---

## 🔒 Security

The project follows basic security practices including:

* JWT-based authentication
* Protected backend routes
* Authentication middleware
* Environment variables for sensitive credentials
* `.env` excluded from Git
* Role-based access to dashboards

---

## 🧪 Development

To check the current Git status:

```bash
git status
```

To save changes:

```bash
git add .
git commit -m "Describe your changes"
git push
```

---

## 🔮 Future Improvements

Possible future enhancements include:

* Employee department management
* Employee profile management
* Attendance tracking
* Leave management
* Payroll management
* Advanced task filtering
* Search functionality
* Notifications
* Admin analytics dashboard
* Responsive mobile UI
* Role-based permissions
* Deployment with cloud hosting

---
Vansh G Shah

B.Tech Information Technology
Dwarkadas J. Sanghvi College of Engineering, Mumbai

---

