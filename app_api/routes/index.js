// app_api/routes/index.js
const express = require('express');
const router = express.Router();

const ctrlTrips = require('../controllers/travel');

// /api/trips
router
  .route('/trips')
  .get(ctrlTrips.tripsList)
  .post(ctrlTrips.tripsAddTrip);

// /api/trips/:tripCode
router
  .route('/trips/:tripCode')
  .get(ctrlTrips.tripsFindByCode)
  .put(ctrlTrips.tripsUpdateTrip)
  .delete(ctrlTrips.tripsDeleteTrip);

module.exports = router;
