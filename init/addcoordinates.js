require("dotenv").config();
const mongoose = require("mongoose");
const Listing = require("../models/listing");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const geocoder = mbxGeocoding({
  accessToken: process.env.MAP_TOKEN,
});

async function addCoordinates() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");

    const listings = await Listing.find({
      $or: [
        { geometry: { $exists: false } },
        { "geometry.coordinates.0": { $exists: false } }
      ]
    });

    for (const listing of listings) {
      try {
        const response = await geocoder.forwardGeocode({
          query: listing.location,
          limit: 1
        }).send();

        const feature = response.body.features[0];

        if (!feature) {
          console.log("Location not found:", listing.location);
          continue;
        }

        await Listing.updateOne(
          { _id: listing._id },
          { $set: { geometry: feature.geometry } }
        );

        console.log("Updated:", listing.title);
      } catch (err) {
        console.error("Failed:", listing.title, err.message);
      }
    }
  } finally {
    await mongoose.disconnect();
  }
}

addCoordinates().catch(console.error);