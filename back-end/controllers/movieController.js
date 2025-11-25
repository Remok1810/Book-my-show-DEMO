const { pool } = require("../db");

const getAllMovies = async (req, res) => {
  try {
    const result = await pool.request().query("SELECT * FROM Movies");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch movies" });
  }
};

const searchMovies = async (req, res) => {
  const { q } = req.query;
  try {
    const result = await pool.request()
      .input("search", `%${q}%`)
      .query("SELECT * FROM Movies WHERE name LIKE @search");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Search failed" });
  }
};

module.exports = { getAllMovies, searchMovies };
