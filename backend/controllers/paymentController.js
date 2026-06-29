const Payment = require('../models/Payment');
const Reservation = require('../models/Reservation');

exports.processPayment = async (req, res) => {
    try {
        const { reservation_id, amount, method } = req.body;
        const payment_status = 'Completed'; // Mock payment logic
        
        const result = await Payment.create({ reservation_id, amount, method, payment_status });
        
        if (payment_status === 'Completed') {
            await Reservation.updateStatus(reservation_id, 'Confirmed');
        }

        res.status(201).json({ message: 'Payment processed successfully', paymentId: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
