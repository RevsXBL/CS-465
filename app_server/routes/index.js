const express = require('express');
const router = express.Router();

const ctrlTravel = require('../controllers/travel');

router.get('/', (req, res) => {
    res.redirect('/travel');
});

router.get('/travel', ctrlTravel.travelList);

module.exports = router;
