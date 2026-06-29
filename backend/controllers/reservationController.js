const Reservation = require('../models/Reservation');

exports.createReservation = async (req, res) => {
    try {
        const result = await Reservation.create(req.body);
        res.status(201).json({ message: 'Reservation created successfully', reservationId: result.insertId });
    } catch (error) {
        console.error(error);
        if (error.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Request ID already exists' });
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.getUserReservations = async (req, res) => {
    try {
        const reservations = await Reservation.findByUserId(req.params.userId);
        res.status(200).json(reservations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
