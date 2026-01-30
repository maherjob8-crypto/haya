const express = require('express');
const router = express.Router();
const { viewAllBookings, viewAllEventBookings, viewAllContacts } = require('../controllers/viewController');

router.get('/bookings', viewAllBookings);
router.get('/event-bookings', viewAllEventBookings);
router.get('/contacts', viewAllContacts);

module.exports = router;
