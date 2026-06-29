const db = require('../config/db');

class Reservation {
    static async create(data) {
        const { request_id, user_id, slot_id, vehicle_id, date, start_time, end_time } = data;
        const [result] = await db.execute(
            'INSERT INTO RESERVATIONS (request_id, user_id, slot_id, vehicle_id, date, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [request_id, user_id, slot_id, vehicle_id, date, start_time, end_time]
        );
        return result;
    }

    static async findByUserId(userId) {
        const [rows] = await db.execute(`
            SELECT r.*, s.slot_number, s.floor, l.location, v.license_plate
            FROM RESERVATIONS r
            JOIN PARKING_SLOTS s ON r.slot_id = s.slot_id
            JOIN PARKING_LOTS l ON s.lot_id = l.lot_id
            JOIN VEHICLES v ON r.vehicle_id = v.vehicle_id
            WHERE r.user_id = ?
            ORDER BY r.date DESC, r.start_time DESC
        `, [userId]);
        return rows;
    }

    static async findAll() {
        const [rows] = await db.execute(`
            SELECT r.*, s.slot_number, s.floor, l.location, v.license_plate, u.name as user_name
            FROM RESERVATIONS r
            JOIN PARKING_SLOTS s ON r.slot_id = s.slot_id
            JOIN PARKING_LOTS l ON s.lot_id = l.lot_id
            JOIN VEHICLES v ON r.vehicle_id = v.vehicle_id
            JOIN USERS u ON r.user_id = u.user_id
            ORDER BY r.date DESC, r.start_time DESC
        `);
        return rows;
    }
    
    static async updateStatus(reservationId, status) {
        const [result] = await db.execute(
            'UPDATE RESERVATIONS SET status = ? WHERE reservation_id = ?',
            [status, reservationId]
        );
        return result;
    }
}
module.exports = Reservation;
