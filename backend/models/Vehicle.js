const db = require('../config/db');

class Vehicle {
    static async create(vehicleData) {
        const { user_id, license_plate, model, type } = vehicleData;
        const vehicleType = type || 'Car';
        const [result] = await db.execute(
            'INSERT INTO VEHICLES (user_id, license_plate, model, type) VALUES (?, ?, ?, ?)',
            [user_id, license_plate, model, vehicleType]
        );
        return result;
    }

    static async findByUserId(userId) {
        const [rows] = await db.execute('SELECT * FROM VEHICLES WHERE user_id = ?', [userId]);
        return rows;
    }
}
module.exports = Vehicle;
