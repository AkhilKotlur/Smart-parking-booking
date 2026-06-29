const db = require('../config/db');

class User {
    static async create(userData) {
        const { name, phone, email, registration_id, password, role } = userData;
        const dob = userData.dob || null;
        const age = userData.age || null;
        const gender = userData.gender || null;
        const userRole = role || 'user';
        const [result] = await db.execute(
            'INSERT INTO USERS (name, phone, email, dob, age, gender, registration_id, password, role) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [name, phone, email, dob, age, gender, registration_id, password, userRole]
        );
        return result;
    }

    static async findById(id) {
        const [rows] = await db.execute('SELECT user_id, name, email, role, phone, registration_id FROM USERS WHERE user_id = ?', [id]);
        return rows[0];
    }
    
    static async findByEmail(email) {
        const [rows] = await db.execute('SELECT * FROM USERS WHERE email = ?', [email]);
        return rows[0];
    }
    
    static async findAll() {
        const [rows] = await db.execute('SELECT user_id, name, email, role, phone, registration_id FROM USERS');
        return rows;
    }
}
module.exports = User;
