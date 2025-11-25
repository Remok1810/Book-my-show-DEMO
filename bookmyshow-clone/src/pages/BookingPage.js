import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";


function BookingPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Destructure movie info from location.state
  const { movieName, price } = location.state || {};

  // Redirect if movie info is missing
  if (!movieName || !price) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>No movie selected</h2>
        <p>Please go back to <a href="/">Home</a> and select a movie first.</p>
      </div>
    );
  }

  // Form state
  const [userName, setUserName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle booking submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userName.trim() || !phoneNumber.trim()) {
      alert("Please fill all fields.");
      return;
    }

    const bookingData = { movieName, price, userName, phoneNumber };

    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();
      setLoading(false);

      if (result.success) {
        alert("Booking confirmed!");
        navigate("/"); // Redirect to home after booking
      } else {
        alert("Failed to save booking. Try again.");
      }
    } catch (err) {
      setLoading(false);
      console.error("Booking error:", err);
      alert("Error connecting to server.");
    }
  };

  return (
    <div className="booking-container" style={{ maxWidth: "400px", margin: "20px auto" }}>
      <h2>Book Ticket</h2>

      <p><strong>Movie:</strong> {movieName}</p>
      <p><strong>Ticket Price:</strong> ₹{price}</p>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>Your Name</label>
          <input
            type="text"
            required
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            style={{ width: "100%", padding: "5px", marginTop: "5px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Phone Number</label>
          <input
            type="text"
            required
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            style={{ width: "100%", padding: "5px", marginTop: "5px" }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{ padding: "8px 15px", cursor: loading ? "not-allowed" : "pointer" }}
        >
          {loading ? "Booking..." : "Submit Booking"}
        </button>
      </form>
    </div>
  );
}

export default BookingPage;

