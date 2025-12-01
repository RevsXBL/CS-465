// app_server/controllers/travel.js

const tripsEndpoint = 'http://localhost:3000/api/trips';
const options = {
  method: 'GET',
  headers: { 'Accept': 'application/json' }
};

// ----------------------------
// TRAVEL LIST PAGE CONTROLLER
// ----------------------------
const travelList = async (req, res) => {
  try {
    const response = await fetch(tripsEndpoint, options);
    const trips = await response.json();

    // Validate API response
    if (!Array.isArray(trips)) {
      return res.render('error', {
        message: 'API did not return a list.',
        error: {}
      });
    }

    if (trips.length === 0) {
      return res.render('travel', {
        title: 'Travlr Getaways',
        trips: [],
        message: 'No trips available.'
      });
    }

    // Render the list page
    res.render('travel', {
      title: 'Travlr Getaways',
      trips
    });

  } catch (err) {
    res.status(500).send(err.message);
  }
};

// ----------------------------
// PLACEHOLDER FOR TRIP DETAILS
// ----------------------------
const travelDetails = async (req, res) => {
  res.render('travel', {
    title: 'Trip Details',
    trips: [],
    message: 'Trip details page placeholder (Module 6 will use this).'
  });
};

module.exports = {
  travelList,
  travelDetails
};
