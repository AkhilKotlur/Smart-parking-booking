USE smart_parking;
ALTER TABLE USERS ADD COLUMN password VARCHAR(255) DEFAULT 'password123';
ALTER TABLE USERS ADD COLUMN role ENUM('user', 'admin') DEFAULT 'user';

INSERT INTO USERS (name, phone, email, registration_id, password, role) 
VALUES ('System Admin', '0000000000', 'admin@smartparking.com', 'ADMIN-001', 'admin123', 'admin')
ON DUPLICATE KEY UPDATE role='admin', password='admin123';
