// app_api/models/seed.js
const mongoose = require('mongoose');
const Trip = require('./travlr');   // actually loads the model

const dbURI = 'mongodb://127.0.0.1:27017/travlr';

const seedData = [
  {
    code: "GALR20214",
    name: "Gale Reef",
    length: "4 nights / 5 days",
    start: new Date("2021-02-14T08:00:00Z"),
    resort: "Emerald Bay, 3 stars",
    perPerson: 799.0,
    image: "reef1.jpg",
    description: "Sample description goes here."
  }
];

mongoose.connect(dbURI);

mongoose.connection.on('connected', async () => {
  console.log("Connected. Seeding database...");

  try {
    await mongoose.connection.db.dropCollection('trips').catch(() => {});
    console.log("Old trips removed.");

    const TripModel = mongoose.model('Trip');
    await TripModel.insertMany(seedData);

    console.log("Seeding complete!");
  } catch (err) {
    console.error("Error seeding:", err);
  } finally {
    mongoose.connection.close();
  }
});
