const { pool } = require("../db");

const bookMovie = async (req, res) => {
  const { movieId, name, phone, tickets } = req.body;

  try {
    // Check movie exists
    const movieResult = await pool.request()
      .input("id", movieId)
      .query("SELECT * FROM Movies WHERE id = @id");

    if (movieResult.recordset.length === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }

    const movieName = movieResult.recordset[0].name;

    // Insert booking
    await pool.request()
      .input("movieId", movieId)
      .input("movieName", movieName)
      .input("name", name)
      .input("phone", phone)
      .input("tickets", tickets)
      .query(`
        INSERT INTO Bookings (movieId, movieName, name, phone, tickets, bookingDate)
        VALUES (@movieId, @movieName, @name, @phone, @tickets, GETDATE())
      `);

    res.json({ message: "Booking confirmed" });

  } catch (err) {
    console.error("Booking Error:", err);
    res.status(500).json({ error: "Booking failed" });
  }
};

module.exports = { bookMovie };
