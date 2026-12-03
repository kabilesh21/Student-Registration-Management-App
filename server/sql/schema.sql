-- Student Management System Schema (MySQL 8 / TiDB Cloud Compatible)

CREATE DATABASE IF NOT EXISTS student_management
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE student_management;

CREATE TABLE IF NOT EXISTS students (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  student_id VARCHAR(20) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  department VARCHAR(100) NOT NULL,
  academic_year VARCHAR(30) NOT NULL,
  gpa DECIMAL(3, 2) NOT NULL,
  enrollment_date DATE NOT NULL,
  status ENUM('Active', 'On Leave', 'Graduated') NOT NULL DEFAULT 'Active',
  address VARCHAR(255) DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_students_student_id (student_id),
  UNIQUE KEY uq_students_email (email),
  INDEX idx_students_department (department),
  INDEX idx_students_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Optional sample records matching the React frontend starter data
INSERT IGNORE INTO students (
  student_id,
  full_name,
  email,
  phone,
  department,
  academic_year,
  gpa,
  enrollment_date,
  status,
  address
) VALUES
  ('STU-2026-001', 'Emily Carter', 'emily.carter@edumint.edu', '+1 (555) 234-8910', 'Computer Science', '3rd Year', 3.88, '2024-09-02', 'Active', '420 Parkview Ave, Boston, MA'),
  ('STU-2026-002', 'Marcus Chen', 'marcus.chen@edumint.edu', '+1 (555) 391-4421', 'Data Science', '4th Year', 3.92, '2023-09-04', 'Active', '88 Harbor St, Seattle, WA'),
  ('STU-2026-003', 'Sophia Patel', 'sophia.patel@edumint.edu', '+1 (555) 612-7830', 'Information Technology', '2nd Year', 3.74, '2025-09-01', 'Active', '15 Cedar Lane, Austin, TX'),
  ('STU-2026-004', 'Daniel Brooks', 'daniel.brooks@edumint.edu', '+1 (555) 480-9123', 'Electrical Engineering', '3rd Year', 3.45, '2024-09-02', 'On Leave', '709 Maple Rd, Chicago, IL'),
  ('STU-2026-005', 'Aisha Rahman', 'aisha.rahman@edumint.edu', '+1 (555) 774-5502', 'Business Administration', '4th Year', 3.95, '2023-09-04', 'Graduated', '302 Lexington Ave, New York, NY'),
  ('STU-2026-006', 'Liam O’Connor', 'liam.oconnor@edumint.edu', '+1 (555) 892-1340', 'Mechanical Engineering', '1st Year', 3.61, '2026-09-01', 'Active', '54 Summit Blvd, Denver, CO');
