USE smart_parking;
ALTER TABLE VEHICLES ADD COLUMN type ENUM('Car', 'Bike') DEFAULT 'Car';
