const travelData = require('../data/travel.json'); 

const travelList = (req, res) => {
    res.render('travel-list', {
        title: 'Travlr Getaways',
        pageHeader: {
            title: 'Travel Packages',
            strapline: 'Browse available travel options'
        },
        trips: travelData
    });
};

module.exports = {
    travelList
};
