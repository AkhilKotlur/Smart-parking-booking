const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.get('/users', adminController.getAllUsers);
router.get('/reservations', adminController.getAllReservations);
router.get('/vehicles', adminController.getAllVehicles);
router.get('/stats', adminController.getStats);

router.delete('/users/:id', adminController.deleteUser);
router.delete('/reservations/:id', adminController.deleteReservation);
router.delete('/vehicles/:id', adminController.deleteVehicle);

module.exports = router;
