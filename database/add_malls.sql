USE smart_parking;

-- Add new Malls
INSERT INTO PARKING_LOTS (location, total_capacity) VALUES ('Westfield Mega Mall', 500);
SET @mall1 = LAST_INSERT_ID();

INSERT INTO PARKING_LOTS (location, total_capacity) VALUES ('Grand Galleria Mall', 300);
SET @mall2 = LAST_INSERT_ID();

INSERT INTO PARKING_LOTS (location, total_capacity) VALUES ('Sunrise Shopping Center', 150);
SET @mall3 = LAST_INSERT_ID();

-- Add slots for Westfield Mega Mall
INSERT INTO PARKING_SLOTS (lot_id, slot_number, floor, type) VALUES 
(@mall1, 'A1', 'Ground', 'Car'), (@mall1, 'A2', 'Ground', 'Car'), (@mall1, 'A3', 'Ground', 'Car'),
(@mall1, 'B1', 'Ground', 'Bike'), (@mall1, 'B2', 'Ground', 'Bike'),
(@mall1, 'C1', '1st', 'Car'), (@mall1, 'C2', '1st', 'Car'), (@mall1, 'C3', '1st', 'Car');

-- Add slots for Grand Galleria Mall
INSERT INTO PARKING_SLOTS (lot_id, slot_number, floor, type) VALUES 
(@mall2, 'G1', 'Ground', 'Car'), (@mall2, 'G2', 'Ground', 'Car'),
(@mall2, 'L1', 'Lower 1', 'Car'), (@mall2, 'L2', 'Lower 1', 'Bike'), (@mall2, 'L3', 'Lower 1', 'Bike');

-- Add slots for Sunrise Shopping Center
INSERT INTO PARKING_SLOTS (lot_id, slot_number, floor, type) VALUES 
(@mall3, 'S1', 'Surface', 'Car'), (@mall3, 'S2', 'Surface', 'Car'), (@mall3, 'S3', 'Surface', 'Car'),
(@mall3, 'B1', 'Surface', 'Bike'), (@mall3, 'B2', 'Surface', 'Bike');
