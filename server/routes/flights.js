const express = require('express');
const router = express.Router();
const flightController = require('../controllers/flightController');
const { mustLogin, mustAdmin } = require('../middleware/auth');

router.get('/', flightController.getAllFlights);
router.get('/:id', flightController.getFlightById);

router.post('/', mustAdmin, flightController.createFlight);
router.put('/:id', mustAdmin, flightController.updateFlight);
router.delete('/:id', mustAdmin, flightController.deleteFlight);

module.exports = router;
