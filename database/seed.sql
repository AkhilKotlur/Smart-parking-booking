USE smart_parking;
INSERT INTO USERS (name, phone, email, registration_id) VALUES ('John Doe', '1234567890', 'john@example.com', 'REG-123') ON DUPLICATE KEY UPDATE name=name;
INSERT INTO PARKING_LOTS (location, total_capacity) VALUES ('Downtown Main', 50);
INSERT INTO PARKING_LOTS (location, total_capacity) VALUES ('City Center Mall', 200);
INSERT INTO PARKING_SLOTS (lot_id, slot_number, floor, type) VALUES (1, 'A1', '1st', 'Car');
INSERT INTO PARKING_SLOTS (lot_id, slot_number, floor, type) VALUES (1, 'A2', '1st', 'Car');
INSERT INTO PARKING_SLOTS (lot_id, slot_number, floor, type) VALUES (1, 'B1', '2nd', 'Bike');
INSERT INTO PARKING_SLOTS (lot_id, slot_number, floor, type) VALUES (2, 'C1', 'Ground', 'Car');
INSERT INTO VEHICLES (user_id, license_plate, model) VALUES (1, 'ABC-1234', 'Honda Civic') ON DUPLICATE KEY UPDATE model=model;

INSERT INTO PARKING_LOTS (location, total_capacity) VALUES ('Westfield Mega Mall', 500);
SET @mall1 = LAST_INSERT_ID();
INSERT INTO PARKING_LOTS (location, total_capacity) VALUES ('Grand Galleria Mall', 300);
SET @mall2 = LAST_INSERT_ID();
INSERT INTO PARKING_LOTS (location, total_capacity) VALUES ('Sunrise Shopping Center', 150);
SET @mall3 = LAST_INSERT_ID();

INSERT INTO PARKING_SLOTS (lot_id, slot_number, floor, type) VALUES 
(@mall1, 'A1', 'Ground', 'Car'), (@mall1, 'A2', 'Ground', 'Car'), (@mall1, 'A3', 'Ground', 'Car'),
(@mall1, 'B1', 'Ground', 'Bike'), (@mall1, 'B2', 'Ground', 'Bike'),
(@mall1, 'C1', '1st', 'Car'), (@mall1, 'C2', '1st', 'Car'), (@mall1, 'C3', '1st', 'Car');

INSERT INTO PARKING_SLOTS (lot_id, slot_number, floor, type) VALUES 
(@mall2, 'G1', 'Ground', 'Car'), (@mall2, 'G2', 'Ground', 'Car'),
(@mall2, 'L1', 'Lower 1', 'Car'), (@mall2, 'L2', 'Lower 1', 'Bike'), (@mall2, 'L3', 'Lower 1', 'Bike');

INSERT INTO PARKING_SLOTS (lot_id, slot_number, floor, type) VALUES 
(@mall3, 'S1', 'Surface', 'Car'), (@mall3, 'S2', 'Surface', 'Car'), (@mall3, 'S3', 'Surface', 'Car'),
(@mall3, 'B1', 'Surface', 'Bike'), (@mall3, 'B2', 'Surface', 'Bike');
