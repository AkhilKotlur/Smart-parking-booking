const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicleController');

router.post('/', vehicleController.addVehicle);
router.get('/:userId', vehicleController.getUserVehicles);

module.exports = router;
