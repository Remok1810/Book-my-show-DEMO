import React, { useState,useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import axios from "axios";

function BookingModal({ show, handleClose, movie, onConfirm }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [tickets, setTickets] = useState(1);
  const API_BASE = "http://localhost:5000";

    useEffect(() => {
    if (show) {
      setName("");
      setPhone("");
      setTickets(1);
    }
  }, [show]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const bookingData = {
        movieId: movie.id,
        name,
        phone,
        tickets,
      };

      await axios.post(`${API_BASE}/api/book`, bookingData);
      alert("Booking Confirmed!");
      onConfirm(bookingData);
      handleClose();
    } catch (err) {
      console.error("Booking Error:", err.response?.data || err.message);
      
    }
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Book Tickets for {movie?.name}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Phone</Form.Label>
            <Form.Control
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Tickets</Form.Label>
            <Form.Control
              type="number"
              min={1}
              value={tickets}
              onChange={(e) => setTickets(e.target.value)}
              required
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100">
            Book Now
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default BookingModal;
