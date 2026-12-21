require("dotenv").config();

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

async function initDB() {
    try {
        if (!process.env.ATLASDB_URL) {
            throw new Error("ATLASDB_URL is missing");
        }

        if (!process.env.SEED_OWNER_ID) {
            throw new Error("SEED_OWNER_ID is missing");
        }

        await mongoose.connect(process.env.ATLASDB_URL);
        console.log("Connected to MongoDB");

        const owner = await User.findById(
            process.env.SEED_OWNER_ID
        );

        if (!owner) {
            throw new Error("Owner user not found");
        }

        const listings = initData.data.map(obj => ({
            ...obj,
            owner: owner._id
        }));

        // Validate all listings before saving
        for (const listing of listings) {
            await new Listing(listing).validate();
        }

        for (const listing of listings) {
            await Listing.updateOne(
                {
                    title: listing.title,
                    location: listing.location
                },
                {
                    $setOnInsert: listing
                },
                {
                    upsert: true,
                    runValidators: true
                }
            );
        }

        console.log("Listings seeded successfully");
    } catch (err) {
        console.error("Seed failed:", err.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

initDB();
