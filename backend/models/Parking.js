const db = require('../config/db');

class Parking {
    static async getAllLots() {
        const [rows] = await db.execute('SELECT * FROM PARKING_LOTS');
        return rows;
    }

    static async getAvailableSlots(lotId, date, startTime, endTime) {
        const query = `
            SELECT s.* 
            FROM PARKING_SLOTS s
            WHERE s.lot_id = ? AND s.status = 'Available'
            AND s.slot_id NOT IN (
                SELECT r.slot_id 
                FROM RESERVATIONS r
                WHERE r.date = ? 
                AND r.status IN ('Pending', 'Confirmed')
                AND (
                    (r.start_time <= ? AND r.end_time > ?) OR
                    (r.start_time < ? AND r.end_time >= ?) OR
                    (r.start_time >= ? AND r.end_time <= ?)
                )
            )
        `;
        const [rows] = await db.execute(query, [
            lotId, date, 
            startTime, startTime, 
            endTime, endTime, 
            startTime, endTime
        ]);
        return rows;
    }
}
module.exports = Parking;
