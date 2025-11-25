// routes/bookingRoutes.js
const express = require("express");
const router = express.Router();
const { bookMovie } = require("../controllers/bookingController");

// POST /api/book - create a new booking
router.post("/", async (req, res) => {
  try {
    await bookMovie(req, res);
  } catch (err) {
    console.error("Booking Route Error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
