const express = require("express");
const { getAllMovies, searchMovies } = require("../controllers/movieController");

const router = express.Router();

router.get("/", getAllMovies);
router.get("/search", searchMovies);

module.exports = router;
