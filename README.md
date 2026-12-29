# 🚀 VARKLearn – AI-Based Student Learning Preference Analysis Platform




\


**VARKLearn** is a web-based learning preference analysis platform designed around the VARK learning framework. It combines an interactive learning interface, student and administrator management, learning activity tracking, VARK assessment records, and an experimental machine-learning prediction system.

The platform aims to provide a unified environment where students can explore learning preferences and administrators can manage users, monitor activities, and access system analytics.

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [VARK Learning Model](#-vark-learning-model)
- [Key Features](#-key-features)
- [System Architecture](#-system-architecture)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Application Modules](#-application-modules)
- [Machine Learning Workflow](#-machine-learning-workflow)
- [Database Design](#-database-design)
- [Application Screenshots](#-application-screenshots--output)
- [Installation and Setup](#-installation-and-setup)
- [Running the Application](#-running-the-application)
- [API Overview](#-api-overview)
- [Security Features](#-security-features)
- [Limitations](#-limitations)
- [Future Enhancements](#-future-enhancements)
- [Author](#-author)

---

## 🎯 Project Overview

Traditional learning environments may not always provide a unified way to record student learning activities, collect learning preference assessments, and explore patterns in student interaction data.

VARKLearn brings these workflows together through a web application built with React and Flask.

The system supports:

- Student registration and authentication.
- Role-based access control.
- Student dashboard and profile management.
- Learning activity recording.
- VARK assessment submissions.
- Experimental machine-learning-based preference prediction.
- Prediction history.
- Administrator dashboard and student management.
- Activity analytics and CSV reporting.

The project also includes an interactive frontend experience introducing the VARK learning framework through visual content and a separate 2.5D learning-method journey.

---

## 🧠 VARK Learning Model

The VARK framework represents four learning preference dimensions.

| Category | Learning Preference | Description                                                            |
| -------- | ------------------- | ---------------------------------------------------------------------- |
| **V**    | Visual              | Learning through diagrams, charts, images and visual representations.  |
| **A**    | Aural               | Learning through listening, discussions and spoken explanations.       |
| **R**    | Read/Write          | Learning through written information, notes and text-based materials.  |
| **K**    | Kinesthetic         | Learning through practical activities, demonstrations and experiences. |

### Four VARK Categories

**1. Visual (V)**

Focuses on visual representations such as diagrams, charts, illustrations and graphical information.

**2. Aural (A)**

Focuses on listening, verbal explanations, discussions and audio-based learning materials.

**3. Read/Write (R)**

Focuses on written content, reading materials, note-taking and text-based resources.

**4. Kinesthetic (K)**

Focuses on practical experiences, hands-on activities, demonstrations and real-world examples.

> VARK preferences are not fixed learner identities. Individuals may use multiple learning approaches depending on the subject and learning situation.

---

## ✨ Key Features

### 👨‍🎓 Student Features

- Student registration and login.
- Secure session-based authentication.
- Personal student dashboard.
- Learning activity creation and tracking.
- VARK assessment submission.
- Behaviour-based experimental prediction.
- Prediction history.
- Profile management.
- Password change functionality.

### 🛡️ Administrator Features

- Administrator dashboard.
- Student management.
- User and role management.
- Account status management.
- Learning activity analytics.
- Model metrics access.
- Audit log monitoring.
- Student data reporting.
- CSV report export.

### 📖 Interactive Learning Experience

- Interactive VARK introduction.
- Visual representation of the four learning categories.
- Dedicated VARK learning content.
- Animated frontend interactions.
- Separate 2.5D learning-method journey.

### 🤖 Machine Learning Integration

- Multi-label classification workflow.
- Support Vector Machine-based prediction pipeline.
- Nine weekly interaction-count input features.
- Four VARK output indicators.
- Prediction history storage.

---

## 🏗️ System Architecture

VARKLearn follows a three-tier client-server architecture.

```text
                 ┌─────────────────────────┐
                 │       USER              │
                 │  Student / Administrator│
                 └────────────┬────────────┘
                              │
                              ▼
                 ┌─────────────────────────┐
                 │      FRONTEND           │
                 │      React + Vite       │
                 │                         │
                 │  Public Website         │
                 │  Authentication         │
                 │  Student Dashboard      │
                 │  Admin Dashboard        │
                 └────────────┬────────────┘
                              │
                       HTTP / JSON API
                              │
                              ▼
                 ┌─────────────────────────┐
                 │       BACKEND           │
                 │       Python Flask      │
                 │                         │
                 │  Authentication         │
                 │  Business Logic         │
                 │  Role Permissions       │
                 │  API Management         │
                 │  ML Prediction          │
                 └────────────┬────────────┘
                              │
                 ┌────────────┴────────────┐
                 ▼                         ▼
       ┌──────────────────┐     ┌──────────────────┐
       │  RELATIONAL DB   │     │  ML MODEL        │
       │  SQLAlchemy      │     │  Joblib / SVM    │
       │                  │     │                  │
       │ Users            │     │ VARK Prediction  │
       │ Activities       │     │                  │
       │ Assessments      │     └──────────────────┘
       │ Predictions      │
       │ Audit Logs       │
       └──────────────────┘
```

The React frontend communicates with the Flask API. The backend handles authentication, permission checks, database operations and machine-learning inference.

---

## 💻 Technology Stack

### Frontend

| Technology   | Purpose                                |
| ------------ | -------------------------------------- |
| React 19     | User interface development             |
| React DOM    | Rendering React components             |
| Vite 6       | Frontend development and build tooling |
| JavaScript   | Application logic                      |
| CSS3         | Styling and responsive layouts         |
| GSAP         | Interface animations                   |
| @gsap/react  | GSAP integration with React            |
| Lenis        | Smooth scrolling                       |
| Lucide React | Interface icons                        |

### Backend

| Technology       | Purpose                       |
| ---------------- | ----------------------------- |
| Python           | Backend programming           |
| Flask 3.1.1      | REST API development          |
| Flask-SQLAlchemy | Database ORM                  |
| Flask-Migrate    | Database migrations           |
| Flask-Bcrypt     | Password hashing              |
| Flask-CORS       | Cross-origin resource sharing |
| Flask-Limiter    | Request rate limiting         |
| python-dotenv    | Environment configuration     |
| PyMySQL          | MySQL database connectivity   |

### Machine Learning and Data Processing

| Technology             | Purpose                         |
| ---------------------- | ------------------------------- |
| Scikit-learn           | Machine learning                |
| Support Vector Machine | Classification algorithm        |
| MultiOutputClassifier  | Multi-label prediction          |
| Pandas                 | Data processing                 |
| Joblib                 | Model serialization and loading |

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Node.js
- Python
- MySQL / compatible relational database

---

## 📂 Project Structure

```text
VARKLearn/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   └── ...
│   │
│   ├── instance/
│   ├── config.py
│   ├── create_owner.py
│   ├── requirements.txt
│   ├── run.py
│   ├── schema.sql
│   └── README_SETUP.md
│
├── public/
│   ├── method-2.5d/
│   │   ├── assets/
│   │   └── index.html
│   │
│   └── assets/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
│
├── PHASE7_INTEGRATION_NOTES.md
├── README_BACKEND_FIRST.md
└── LOGOUT_BACK_NAVIGATION_FIX_NOTES.txt
```

*Note: This is a simplified overview of the main project files and folders.*

---

## 🧩 Application Modules

### 1. Public Website Module

Provides the main VARKLearn landing page, project introduction, learning framework information and interactive learning content.

### 2. Authentication Module

Supports student registration, login, logout and current-user session management.

### 3. Student Dashboard Module

Provides student-specific information, activity records, assessment information and prediction history.

### 4. Learning Activity Module

Allows authenticated students to record and retrieve their learning activities.

### 5. VARK Assessment Module

Stores assessment answers and optional self-reported learning preferences.

### 6. Machine Learning Prediction Module

Accepts nine weekly interaction-count features and generates experimental multi-label VARK outputs.

### 7. Administrator Module

Provides permission-controlled student management, analytics, user management and reporting functionality.

### 8. Profile Management Module

Supports viewing and updating profile information and changing account passwords.

---

## 🤖 Machine Learning Workflow

VARKLearn includes an experimental multi-label machine-learning pipeline.

### Model Configuration

| Parameter           | Configuration              |
| ------------------- | -------------------------- |
| Algorithm           | Support Vector Machine     |
| Classification      | Multi-label classification |
| Model strategy      | MultiOutputClassifier      |
| Input features      | 9                          |
| Feature names       | vle1 to vle9               |
| Output targets      | V, A, R and K              |
| Model serialization | Joblib                     |

### Prediction Process

```text
Student Interaction Features
          │
          ▼
Input Validation
          │
          ▼
Data Preprocessing
          │
          ▼
Support Vector Machine
          │
          ▼
Multi-label Classification
          │
          ▼
VARK Output Indicators
          │
          ▼
Save Prediction History
```

The model uses nine weekly interaction-count features (`vle1` through `vle9`) and produces four binary VARK output indicators.

The documented model-development configuration records 634 training rows and 159 held-out rows. The held-out partition was not used for model selection or fitting.

**Research limitation:** The prediction outputs are experimental binary indicators, not calibrated confidence percentages, questionnaire results or medical/educational diagnoses. They do not establish that matching teaching to a VARK category improves academic performance.

---

## 🗄️ Database Design

The backend uses SQLAlchemy models to organise application data.

| Database Entity     | Purpose                                             |
| ------------------- | --------------------------------------------------- |
| Users               | Account details, password hashes and account status |
| Roles               | User role definitions                               |
| Permissions         | Permission definitions                              |
| Role Permissions    | Role-to-permission mapping                          |
| Login History       | Login records                                       |
| Learning Activities | Student learning activity information               |
| VARK Assessments    | Assessment answers and self-reported preferences    |
| VARK Predictions    | Model prediction records                            |
| Model Metrics       | Model-related metric information                    |
| Audit Logs          | Administrative and system activity records          |

---

## 📸 Application Screenshots & Output

The following sections are intended to display genuine screenshots captured from the running VARKLearn application.

Create the folder:

```text
docs/
└── screenshots/
    ├── home-page.png
    ├── login-page.png
    ├── registration-page.png
    ├── student-dashboard.png
    ├── vark-assessment.png
    ├── prediction-result.png
    ├── admin-dashboard.png
    └── interactive-book.png
```

## Application Screenshots & Output

### 1. Home Page

![VARKLearn Home Page](docs/screenshots/home.webp)

### 2. Authentication

![VARKLearn Login Page](docs/screenshots/login.webp)

### 3. Student Dashboard

![VARKLearn Student Dashboard](docs/screenshots/student-dashboard.webp)

### 4. VARK Assessment

![VARKLearn VARK Assessment](docs/screenshots/interactive-book.png)

### 5. Machine Learning Prediction Output

![VARKLearn Prediction Result](docs/screenshots/prediction-result.webp)

### 6. Administrator Dashboard

![VARKLearn Administrator Dashboard](docs/screenshots/admin-dashboard.webp)

### 7. Role & Permissions

![VARKLearn Role Permissions](docs/screenshots/role_permissions.webp)


---

## ⚙️ Installation and Setup

### Prerequisites

Install the following tools before running the project:

- Node.js and npm
- Python
- Git
- MySQL or a compatible configured database

### Step 1 – Clone the Repository

```bash
git clone https://github.com/dineshkumar-S11/VARKLearn.git
```

### Step 2 – Navigate to the Project

```bash
cd VARKLearn
```

### Step 3 – Install Frontend Dependencies

```bash
npm install
```

### Step 4 – Configure the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a Python virtual environment:

**Windows PowerShell**

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install the Python dependencies:

```bash
pip install -r requirements.txt
```

### Step 5 – Configure Environment Variables

Create a local `.env` file inside the backend directory.

Configure the required values according to the backend setup documentation.

Example configuration:

```env
SECRET_KEY=replace-with-a-strong-random-secret
DATABASE_URL=your-database-connection-string
FRONTEND_ORIGIN=http://localhost:5173
```

Do not upload the `.env` file, real passwords or secret keys to GitHub.

Refer to `backend/README_SETUP.md` for the database and owner-account setup instructions.

---

## ▶️ Running the Application

VARKLearn requires the frontend and backend development servers to run separately.

### Start the Backend

From the backend directory, activate the virtual environment and run:

```bash
python run.py
```

The local backend is configured to run on:

```text
http://127.0.0.1:5000
```

### Start the Frontend

Open a second terminal in the project root:

```bash
npm run dev
```

Open the Vite development URL:

```text
http://localhost:5173
```

The frontend communicates with the Flask backend through the configured API connection.

---

## 🔌 API Overview

The Flask backend exposes JSON API routes under `/api`.

| Method      | Endpoint                   | Description                         |
| ----------- | -------------------------- | ----------------------------------- |
| POST        | `/api/auth/register`       | Register a student                  |
| POST        | `/api/auth/login`          | Authenticate a user                 |
| POST        | `/api/auth/logout`         | End the current session             |
| GET         | `/api/auth/me`             | Retrieve current user               |
| GET         | `/api/student/dashboard`   | Student dashboard data              |
| GET / POST  | `/api/student/activity`    | Retrieve or create activities       |
| GET / POST  | `/api/student/assessment`  | Retrieve or submit assessment       |
| GET         | `/api/student/prediction`  | Retrieve prediction history         |
| POST        | `/api/student/predict`     | Generate an experimental prediction |
| GET / PATCH | `/api/profile`             | Retrieve or update profile          |
| PATCH       | `/api/profile/password`    | Change password                     |
| GET         | `/api/admin/dashboard`     | Administrator dashboard             |
| GET         | `/api/admin/students`      | Student listing                     |
| GET         | `/api/admin/analytics`     | Activity analytics                  |
| GET         | `/api/admin/model-metrics` | Model metrics                       |
| GET         | `/api/admin/audit-logs`    | Audit records                       |
| GET         | `/api/admin/report.csv`    | CSV reporting                       |

Access to protected routes is controlled by backend authentication and permission checks.

---

## 🔐 Security Features

The project includes security-related controls such as:

- Password hashing using Flask-Bcrypt.
- Server-side role and permission checks.
- Session-based authentication.
- Session-version invalidation.
- Login and registration rate limiting.
- Password input validation.
- Failed-login auditing.
- Temporary-password change enforcement.
- Input validation.
- CSV formula-injection protection.
- Security response headers.
- Environment-based secret configuration.

Security settings should be reviewed and tested again before production deployment.

---

## ⚠️ Limitations

- The machine-learning model is experimental.
- VLE interaction-count features are manually entered.
- Learning activity records are not automatically converted into the nine model features.
- Model outputs are binary indicators rather than calibrated probabilities.
- Real password-reset email and Google OAuth are outside the documented current scope.
- Production deployment and complete end-to-end regression testing require separate verification.

---

## 🚀 Future Enhancements

- Automated learning activity data collection.
- Improved model evaluation using independent datasets.
- Expanded learning resources for the four VARK categories.
- More interactive learning experiences.
- Improved accessibility and responsive interface support.
- Additional student progress analytics.
- Extended administrator reporting.
- Production deployment and monitoring.

---

## 👨‍💻 Author

**DINESH KUMAR D**

B.Tech – Artificial Intelligence and Data Science

V.S.B. College of Engineering Technical Campus

GitHub: [@dineshkumar-S11](https://github.com/dineshkumar-S11)

Project Repository: [VARKLearn](https://github.com/dineshkumar-S11/VARKLearn)

---

## 📄 License

No license has currently been specified for this repository. All rights remain with the respective copyright holders unless a license is added.

---

\<p align="center">   \<b>VARKLearn – Exploring Learning Preferences Through Technology\</b>   \<br>   Built with React, Python, Flask and Machine Learning. \</p>
