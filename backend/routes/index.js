const express = require('express');
const router = express.Router();

const userRoutes = require('./userRoutes');
const vehicleRoutes = require('./vehicleRoutes');
const parkingRoutes = require('./parkingRoutes');
const reservationRoutes = require('./reservationRoutes');
const paymentRoutes = require('./paymentRoutes');
const adminRoutes = require('./adminRoutes');

router.use('/users', userRoutes);
router.use('/vehicles', vehicleRoutes);
router.use('/', parkingRoutes); // Maps to /api/lots and /api/slots
router.use('/reservations', reservationRoutes);
router.use('/payments', paymentRoutes);
router.use('/admin', adminRoutes);

module.exports = router;
