const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { create, myBookings, cancel } = require("../controllers/bookingsController");

// create booking (authenticated)
router.post("/", auth, create);

// get current user's bookings
router.get("/", auth, myBookings);

// cancel booking (authenticated). Only owner or admin allowed.
router.post("/:id/cancel", auth, cancel);

module.exports = router;
