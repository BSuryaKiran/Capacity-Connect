-- ==============================================================================
-- CapacityConnect Complete MySQL Database Initialization & Schema Script
-- Designed for MySQL Workbench & Spring Boot Integration
-- Database Name: capacityconnect_db
-- ==============================================================================

-- 1. Create and Select Database
CREATE DATABASE IF NOT EXISTS capacityconnect_db 
DEFAULT CHARACTER SET utf8mb4 
DEFAULT COLLATE utf8mb4_unicode_ci;

USE capacityconnect_db;

-- Disable Foreign Key checks for clean teardown/recreation if needed
SET FOREIGN_KEY_CHECKS = 0;

-- 2. Drop existing tables if re-initializing schema manually
DROP TABLE IF EXISTS question_correct_indices;
DROP TABLE IF EXISTS question_options;
DROP TABLE IF EXISTS questions;
DROP TABLE IF EXISTS assessment_results;
DROP TABLE IF EXISTS course_feedback;
DROP TABLE IF EXISTS course_modules;
DROP TABLE IF EXISTS training_sessions;
DROP TABLE IF EXISTS library_resources;
DROP TABLE IF EXISTS announcements;
DROP TABLE IF EXISTS assessments;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS users;

SET FOREIGN_KEY_CHECKS = 1;

-- ==============================================================================
-- 3. CREATE TABLES (MySQL DDL Matching JPA Entities)
-- ==============================================================================

-- Table: users
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    department VARCHAR(255),
    organization VARCHAR(255),
    phone VARCHAR(50),
    greeting VARCHAR(255),
    subtitle VARCHAR(255),
    qualifications VARCHAR(500),
    work_experience VARCHAR(500),
    interests VARCHAR(500),
    status VARCHAR(50) DEFAULT 'Active',
    is_demo BOOLEAN DEFAULT FALSE,
    is_custom BOOLEAN DEFAULT FALSE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table: courses
CREATE TABLE IF NOT EXISTS courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    level VARCHAR(50),
    target_competency VARCHAR(255),
    description VARCHAR(2000),
    prerequisites VARCHAR(1000),
    duration VARCHAR(100),
    trainer_name VARCHAR(255),
    trainer_email VARCHAR(255),
    learners INT DEFAULT 0,
    max_enrolled INT DEFAULT 30,
    completion_rate INT DEFAULT 0,
    status VARCHAR(50) DEFAULT 'Active',
    status_variant VARCHAR(50) DEFAULT 'success',
    last_updated VARCHAR(100) DEFAULT 'Recently',
    is_trainer_added BOOLEAN DEFAULT FALSE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table: course_modules
CREATE TABLE IF NOT EXISTS course_modules (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_id BIGINT,
    title VARCHAR(255) NOT NULL,
    duration VARCHAR(100),
    topics VARCHAR(1000),
    completed_by INT DEFAULT 0,
    CONSTRAINT fk_module_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table: assessments
CREATE TABLE IF NOT EXISTS assessments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    course VARCHAR(255),
    duration INT DEFAULT 20,
    passing_score INT DEFAULT 70,
    difficulty VARCHAR(50) DEFAULT 'Intermediate',
    status VARCHAR(50) DEFAULT 'available',
    competency VARCHAR(255),
    description VARCHAR(1500),
    due_date VARCHAR(100),
    format VARCHAR(100) DEFAULT 'MCQ Questionnaire',
    trainer_name VARCHAR(255),
    trainer_email VARCHAR(255),
    is_trainer_added BOOLEAN DEFAULT FALSE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table: questions
CREATE TABLE IF NOT EXISTS questions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    assessment_id BIGINT,
    question VARCHAR(1000) NOT NULL,
    type VARCHAR(50) DEFAULT 'single',
    explanation VARCHAR(1000),
    CONSTRAINT fk_question_assessment FOREIGN KEY (assessment_id) REFERENCES assessments(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table: question_options (ElementCollection for question choices)
CREATE TABLE IF NOT EXISTS question_options (
    question_id BIGINT NOT NULL,
    option_text VARCHAR(500),
    CONSTRAINT fk_options_question FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table: question_correct_indices (ElementCollection for correct answer indices)
CREATE TABLE IF NOT EXISTS question_correct_indices (
    question_id BIGINT NOT NULL,
    correct_index INT,
    CONSTRAINT fk_indices_question FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table: assessment_results
CREATE TABLE IF NOT EXISTS assessment_results (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    assessment_id BIGINT,
    assessment_title VARCHAR(255),
    course VARCHAR(255),
    learner_name VARCHAR(255),
    learner_email VARCHAR(255),
    trainer_name VARCHAR(255),
    trainer_email VARCHAR(255),
    score INT,
    passing_score INT,
    passed BOOLEAN,
    total_questions INT,
    correct_count INT,
    submitted_at VARCHAR(100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table: course_feedback
CREATE TABLE IF NOT EXISTS course_feedback (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_id BIGINT,
    course_title VARCHAR(255),
    learner_name VARCHAR(255),
    learner_email VARCHAR(255),
    rating INT,
    content_relevance VARCHAR(255),
    feedback_text VARCHAR(1500),
    submitted_at VARCHAR(100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table: training_sessions
CREATE TABLE IF NOT EXISTS training_sessions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    date VARCHAR(100),
    time VARCHAR(100),
    mode VARCHAR(100),
    location VARCHAR(255),
    participants INT DEFAULT 0,
    max_participants INT DEFAULT 30,
    status VARCHAR(50) DEFAULT 'Confirmed',
    status_variant VARCHAR(50) DEFAULT 'success',
    trainer_name VARCHAR(255),
    trainer_email VARCHAR(255),
    agenda VARCHAR(1000),
    is_trainer_added BOOLEAN DEFAULT FALSE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table: library_resources
CREATE TABLE IF NOT EXISTS library_resources (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    type VARCHAR(100),
    format VARCHAR(50),
    course VARCHAR(255),
    trainer_name VARCHAR(255),
    uploaded_at VARCHAR(100),
    url VARCHAR(500),
    description VARCHAR(1500)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table: announcements
CREATE TABLE IF NOT EXISTS announcements (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content VARCHAR(2000) NOT NULL,
    priority VARCHAR(50) DEFAULT 'Medium',
    date VARCHAR(100),
    author VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==============================================================================
-- 4. INSERT INITIAL DEMO DATA FOR TESTING IN MYSQL WORKBENCH
-- ==============================================================================

INSERT INTO users (name, email, password, role, department, organization, status, is_demo, is_custom) VALUES
('Dr. Anita Sharma', 'anita.sharma@gov.in', 'password123', 'Trainer', 'Public Administration', 'National Academy of Administration', 'Active', TRUE, FALSE),
('Vikram Patel', 'vikram.patel@gov.in', 'password123', 'Learner', 'Rural Development', 'Ministry of Rural Development', 'Active', TRUE, FALSE),
('System Administrator', 'admin@capacityconnect.gov.in', 'admin123', 'Admin', 'IT & Operations', 'CapacityConnect HQ', 'Active', TRUE, FALSE);

INSERT INTO courses (title, category, level, target_competency, description, duration, trainer_name, trainer_email, learners, completion_rate, is_trainer_added) VALUES
('Public Policy & Governance Excellence', 'Governance', 'Advanced', 'Policy Formulation & Analysis', 'Comprehensive guide to public policy design, stakeholding, and administrative governance.', '6 Weeks', 'Dr. Anita Sharma', 'anita.sharma@gov.in', 45, 88, TRUE),
('Digital Transformation in Public Sector', 'Technology', 'Intermediate', 'E-Governance & Cloud Solutions', 'Learn how to leverage AI, cloud services, and digital workflows for public service delivery.', '4 Weeks', 'Dr. Anita Sharma', 'anita.sharma@gov.in', 60, 92, TRUE);

INSERT INTO announcements (title, content, priority, date, author) VALUES
('Annual Capacity Enhancement Summit 2026', 'Join us for the national summit on civil service competency building on Sept 15.', 'High', '2026-08-30', 'CapacityConnect Admin'),
('New E-Governance Modules Added', 'Explore updated interactive modules for digital service delivery now live.', 'Medium', '2026-08-28', 'Dr. Anita Sharma');

-- ==============================================================================
-- 5. VERIFICATION QUERIES FOR MYSQL WORKBENCH
-- ==============================================================================

SHOW TABLES;

SELECT id, name, email, role, department FROM users;
SELECT id, title, category, level, trainer_name FROM courses;
SELECT id, title, priority, author FROM announcements;
