const express = require('express');
const router = express.Router();

const ctrlTravel = require('../controllers/travel');

router.get('/', (req, res) => {
    res.redirect('/travel');
});

// travel list page
router.get('/travel', ctrlTravel.travelList);

// placeholder for individual trip pages
router.get('/travel/:tripCode', ctrlTravel.travelDetails);

module.exports = router;
