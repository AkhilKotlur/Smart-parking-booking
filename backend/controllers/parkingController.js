const Parking = require('../models/Parking');

exports.getLots = async (req, res) => {
    try {
        const lots = await Parking.getAllLots();
        res.status(200).json(lots);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.getAvailableSlots = async (req, res) => {
    try {
        const { lotId, date, startTime, endTime } = req.query;
        if (!lotId || !date || !startTime || !endTime) {
            return res.status(400).json({ error: 'Missing required query parameters' });
        }
        const slots = await Parking.getAvailableSlots(lotId, date, startTime, endTime);
        res.status(200).json(slots);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
