const Vehicle = require('../models/Vehicle');

exports.addVehicle = async (req, res) => {
    try {
        const result = await Vehicle.create(req.body);
        res.status(201).json({ message: 'Vehicle added successfully', vehicleId: result.insertId });
    } catch (error) {
        console.error(error);
        if (error.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'License plate already exists' });
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.getUserVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.findByUserId(req.params.userId);
        res.status(200).json(vehicles);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
