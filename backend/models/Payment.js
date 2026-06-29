const db = require('../config/db');

class Payment {
    static async create(data) {
        const { reservation_id, amount, method, payment_status } = data;
        const [result] = await db.execute(
            'INSERT INTO PAYMENTS (reservation_id, amount, method, payment_status) VALUES (?, ?, ?, ?)',
            [reservation_id, amount, method, payment_status]
        );
        return result;
    }
}
module.exports = Payment;
