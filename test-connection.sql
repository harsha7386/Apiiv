-- Test MySQL Connection
-- Run these queries to verify your setup

-- 1. Check if database exists
SHOW DATABASES LIKE 'apiiv_db';

-- 2. Use the database
USE apiiv_db;

-- 3. Check if table exists
SHOW TABLES LIKE 'inquiries';

-- 4. Check table structure
DESCRIBE inquiries;

-- 5. Insert test data
INSERT INTO inquiries (name, email, phone, company, message, type) 
VALUES ('Test User', 'test@example.com', '1234567890', 'Test Company', 'Test message', 'hire');

-- 6. Verify data inserted
SELECT * FROM inquiries;