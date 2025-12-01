// app_api/controllers/travel.js
const mongoose = require('mongoose');
const Trip = mongoose.model('Trip');

// GET /api/trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({}).exec();
    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json(err);
  }
};

// GET /api/trips/:tripCode
const tripsFindByCode = async (req, res) => {
  try {
    const trip = await Trip.findOne({ code: req.params.tripCode }).exec();
    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }
    res.status(200).json(trip);
  } catch (err) {
    res.status(500).json(err);
  }
};

// POST /api/trips
const tripsAddTrip = (req, res) => {
  res.status(501).json({ message: "Add Trip not implemented yet" });
};

// PUT /api/trips/:tripCode
const tripsUpdateTrip = (req, res) => {
  res.status(501).json({ message: "Update Trip not implemented yet" });
};

// DELETE /api/trips/:tripCode
const tripsDeleteTrip = (req, res) => {
  res.status(501).json({ message: "Delete Trip not implemented yet" });
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};
