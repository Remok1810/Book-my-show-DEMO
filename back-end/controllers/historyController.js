const { pool } = require("../db");

// Get all booking history
const getHistory = async (req, res) => {
  try {
    const result = await pool.request().query(`
      SELECT * FROM Bookings ORDER BY bookingDate DESC
    `);
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch history" });
  }
};

// Delete a single booking
const deleteHistoryItem = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.request()
      .input("id", id)
      .query("DELETE FROM Bookings WHERE id = @id");
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Delete failed" });
  }
};

// Clear all booking history
const clearHistory = async (req, res) => {
  try {
    await pool.request().query("DELETE FROM Bookings");
    res.json({ message: "All history cleared" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Clear history failed" });
  }
};

module.exports = { getHistory, deleteHistoryItem, clearHistory };
