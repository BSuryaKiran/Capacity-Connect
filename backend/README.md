# CapacityConnect Spring Boot Backend

A robust, enterprise-ready Spring Boot 3 REST API backend designed for the **Capacity Connect** platform. It provides complete backend services for Learners, Trainers, and Administrators, including user authentication, course management, training workshops, MCQs & assessments, trainer resource library, announcements, and admin platform management.

---

## 🚀 Tech Stack

- **Framework**: Spring Boot 3.2.3 (Java 17+)
- **Database**: **MySQL** (compatible with MySQL Workbench, auto-creates database `capacityconnect_db`)
- **Persistence**: Spring Data JPA / Hibernate (`ddl-auto=update`)
- **Validation**: Jakarta Bean Validation
- **Build Tool**: Maven (`pom.xml`) with Maven Wrapper (`mvnw.cmd`)
- **API Spec**: RESTful JSON endpoints with CORS enabled for React frontend

---

## 🐬 MySQL Database & MySQL Workbench Setup

1. Make sure your local **MySQL Server** service is running on port `3306`.
2. Open `src/main/resources/application.properties` and verify your MySQL credentials:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/capacityconnect_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
   spring.datasource.username=root
   spring.datasource.password=root
   ```
3. When you start the Spring Boot application, Hibernate will **automatically create the `capacityconnect_db` schema** and all required tables:
   - `users`
   - `courses`
   - `course_modules`
   - `training_sessions`
   - `assessments`
   - `questions`
   - `assessment_results`
   - `course_feedback`
   - `library_resources`
   - `announcements`

4. Open **MySQL Workbench**, create/open a connection to `localhost:3306`, and refresh the Schemas panel. You will see `capacityconnect_db` with all tables and pre-seeded demo records!

---

## 🛠️ Project Architecture & Endpoints

### 1. Authentication & User Management (`/api/auth`, `/api/users`)
- `POST /api/auth/login` — Authenticate user (Supports Demo accounts & Registered users)
- `POST /api/auth/register` — Register new Learner or Trainer (Admin registration restricted)
- `GET  /api/auth/me?email=...` — Retrieve current session profile
- `GET  /api/users` — Admin view of all platform users
- `PUT  /api/users/{id}/approve` — Admin user approval
- `PUT  /api/users/{id}/role` — Admin user role update

### 2. Courses & Learning Management (`/api/courses`, `/api/feedback`)
- `GET  /api/courses` — List all published courses with modules
- `GET  /api/courses/{id}` — Get single course details
- `POST /api/courses` — Create new course with modules (Trainer functionality)
- `POST /api/courses/{id}/enroll` — Enroll learner into course
- `POST /api/feedback` — Submit course feedback (Trainee requirement)
- `GET  /api/feedback/course/{courseId}` — Retrieve feedback for course

### 3. Training Workshops (`/api/trainings`)
- `GET  /api/trainings` — List all scheduled training workshops
- `POST /api/trainings` — Schedule new workshop (Trainer functionality)
- `POST /api/trainings/{id}/attend` — Register attendee for session

### 4. Assessments & MCQ Quizzes (`/api/assessments`)
- `GET  /api/assessments` — Get all available assessments with question sets
- `GET  /api/assessments/{id}` — Get specific assessment details
- `POST /api/assessments` — Create new assessment with MCQ questions & correct answers (Trainer functionality)
- `POST /api/assessments/submit` — Submit quiz attempt, auto-calculate score, check passing threshold, record result
- `GET  /api/assessments/results` — Retrieve assessment results (Filterable by learner/trainer email)

### 5. Trainer Resource Library (`/api/library`)
- `GET  /api/library` — Access recorded lectures, slide decks, and study guides
- `POST /api/library` — Upload new study materials (Trainer functionality)

### 6. System Announcements & Competencies (`/api/announcements`, `/api/competencies`)
- `GET  /api/announcements` — Get published homepage announcements
- `POST /api/announcements` — Publish platform announcement (Admin functionality)
- `GET  /api/competencies` — View organizational competencies
- `GET  /api/competencies/trainers?subject=...` — Find suitable trainers matched to specific competencies

### 7. Role Dashboards (`/api/dashboard`)
- `GET /api/dashboard/learner` — Learner dynamic progress and course metrics
- `GET /api/dashboard/trainer` — Trainer cohort metrics and active sessions
- `GET /api/dashboard/admin` — System-wide analytics and audit statistics

---

## 🏃 How to Run the Backend

### Windows PowerShell / Command Prompt:
```cmd
cd "e:\SIH PROJECT\backend"
.\mvnw.cmd spring-boot:run
```

Or if Maven (`mvn`) is installed globally:
```cmd
mvn spring-boot:run
```

The server starts at `http://localhost:8080`.
