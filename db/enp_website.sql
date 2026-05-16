-- Eldoret National Polytechnic (ENP)
-- Database schema starter (production-ready foundation)

CREATE DATABASE IF NOT EXISTS enp_website;
USE enp_website;

-- USERS TABLE
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fullname VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ADMIN PROFILE CONTENT
CREATE TABLE IF NOT EXISTS staff_profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  position VARCHAR(100) NOT NULL,
  bio TEXT,
  image VARCHAR(255),
  role_type VARCHAR(50) NOT NULL
);

-- DEPARTMENTS
CREATE TABLE IF NOT EXISTS departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  department_name VARCHAR(100) NOT NULL,
  hod_name VARCHAR(100) NOT NULL,
  description TEXT
);

-- LECTURERS
CREATE TABLE IF NOT EXISTS lecturers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lecturer_name VARCHAR(100) NOT NULL,
  department_id INT NOT NULL,
  unit_name VARCHAR(100) NOT NULL,
  CONSTRAINT fk_lecturers_department
    FOREIGN KEY (department_id) REFERENCES departments(id)
    ON DELETE CASCADE
);

-- COURSES (admin-managed)
CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_name VARCHAR(100) NOT NULL,
  duration VARCHAR(50),
  requirements TEXT,
  fees VARCHAR(50)
);

-- ANNOUNCEMENTS
CREATE TABLE IF NOT EXISTS announcements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- OPTIONAL: seed example admin (replace PASTE_HASH_HERE)
-- INSERT INTO users (fullname, email, password, role)
-- VALUES ('System Admin', 'admin@enp.ac.ke', 'PASTE_HASH_HERE', 'admin');

