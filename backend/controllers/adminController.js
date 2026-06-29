const User = require('../models/User');
const Reservation = require('../models/Reservation');
const db = require('../config/db');

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.getAllReservations = async (req, res) => {
    try {
        const reservations = await Reservation.findAll();
        res.status(200).json(reservations);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.getAllVehicles = async (req, res) => {
    try {
        const [vehicles] = await db.execute('SELECT v.*, u.name as user_name, u.email FROM VEHICLES v JOIN USERS u ON v.user_id = u.user_id');
        res.status(200).json(vehicles);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.getStats = async (req, res) => {
    try {
        const [[{ total_users }]] = await db.execute('SELECT COUNT(*) as total_users FROM USERS WHERE role = "user"');
        const [[{ total_reservations }]] = await db.execute('SELECT COUNT(*) as total_reservations FROM RESERVATIONS');
        const [[{ total_revenue }]] = await db.execute('SELECT SUM(amount) as total_revenue FROM PAYMENTS WHERE payment_status="Completed"');
        res.status(200).json({ total_users, total_reservations, total_revenue: total_revenue || 0 });
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        await db.execute('DELETE FROM USERS WHERE user_id = ? AND role = "user"', [req.params.id]);
        res.status(200).json({ message: 'User deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.deleteReservation = async (req, res) => {
    try {
        await db.execute('DELETE FROM RESERVATIONS WHERE reservation_id = ?', [req.params.id]);
        res.status(200).json({ message: 'Reservation deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.deleteVehicle = async (req, res) => {
    try {
        await db.execute('DELETE FROM VEHICLES WHERE vehicle_id = ?', [req.params.id]);
        res.status(200).json({ message: 'Vehicle deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
