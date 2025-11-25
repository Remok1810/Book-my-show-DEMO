import React, { useEffect, useState } from "react";
import axios from "axios";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/bookings");
      setHistory(res.data || []);
    } catch (err) {
      console.error("History load error:", err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Booking History</h2>
      <table className="table table-bordered mt-3">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Movie</th>
            <th>Tickets</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {history.map((h, i) => (
            <tr key={i}>
              <td>{h.name}</td>
              <td>{h.phone}</td>
              <td>{h.movie}</td>
              <td>{h.tickets}</td>
              <td>{new Date(h.date).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default History;
