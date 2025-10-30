-- APIIV Global Solutions Database Setup
-- Run this script in MySQL Workbench

-- 1. Create Database
CREATE DATABASE IF NOT EXISTS apiiv_db;

-- 2. Use the database
USE apiiv_db;

-- 3. Create inquiries table
CREATE TABLE IF NOT EXISTS inquiries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    company VARCHAR(255),
    message TEXT,
    type VARCHAR(10) NOT NULL CHECK (type IN ('hire', 'job')),
    status VARCHAR(20) NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in-progress', 'completed')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 4. Create user for the application (optional but recommended)
CREATE USER IF NOT EXISTS 'apiiv_user'@'localhost' IDENTIFIED BY 'apiiv_password';
GRANT ALL PRIVILEGES ON apiiv_db.* TO 'apiiv_user'@'localhost';
FLUSH PRIVILEGES;

-- 5. Insert sample data for testing
INSERT INTO inquiries (name, email, phone, company, message, type, status) VALUES
('John Doe', 'john@example.com', '9876543210', 'Tech Corp', 'Looking for React developers', 'hire', 'new'),
('Jane Smith', 'jane@example.com', '9876543211', '', 'Seeking Java developer position', 'job', 'new');

-- 6. Verify the setup
SELECT 'Database setup completed successfully!' as Status;
SELECT COUNT(*) as 'Total Records' FROM inquiries;
SELECT * FROM inquiries;