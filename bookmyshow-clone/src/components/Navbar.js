import React, { useState } from "react";
import { Navbar, Nav, Dropdown, Button, Modal, Container, Table } from "react-bootstrap";
import axios from "axios";

function MyNavbar({ onLogout, user }) { // receive onLogout prop
  const [language, setLanguage] = useState("English");
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState([]);
  const API_BASE = "http://localhost:5000";

  const handleLanguageChange = (lang) => setLanguage(lang);

  const loadHistory = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/history`);
      setHistory(res.data || []);
    } catch (err) {
      console.error("Error loading history:", err.response?.data || err.message);
      setHistory([]);
    }
  };

  const openHistory = async () => {
    await loadHistory();
    setShowHistory(true);
  };

  const clearHistory = async () => {
    if (!window.confirm("Clear all history?")) return;
    try {
      await axios.delete(`${API_BASE}/api/history/clear`);
      setHistory([]);
    } catch (err) {
      console.error("Error clearing history:", err.response?.data || err.message);
    }
  };

  const deleteOne = async (id) => {
    if (!window.confirm("Delete this entry?")) return;
    try {
      await axios.delete(`${API_BASE}/api/history/delete/${id}`);
      setHistory(history.filter((h) => h.id !== id));
    } catch (err) {
      console.error("Delete failed:", err.response?.data || err.message);
    }
  };

  return (
    <>
      <Navbar expand="lg" bg="dark" variant="dark" sticky="top">
        <Container>
          <Navbar.Brand href="#">BookMyShow</Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">Movies</Nav.Link>
            </Nav>

            <div className="d-flex align-items-center flex-column flex-lg-row">
              <Dropdown className="me-2 mb-2 mb-lg-0">
                <Dropdown.Toggle variant="secondary">{language}</Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => handleLanguageChange("English")}>English</Dropdown.Item>
                  <Dropdown.Item onClick={() => handleLanguageChange("Tamil")}>Tamil</Dropdown.Item>
                  <Dropdown.Item onClick={() => handleLanguageChange("Hindi")}>Hindi</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>

              <Button variant="outline-info" onClick={openHistory} className="me-2">
                History
              </Button>

              {/* Logout button */}
              {user && (
                <Button variant="outline-danger" onClick={onLogout}>
                  Logout
                </Button>
              )}
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Modal show={showHistory} onHide={() => setShowHistory(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Booking History</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {history.length === 0 ? (
            <p>No history found.</p>
          ) : (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Movie</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Tickets</th>
                  <th>Booking Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h) => (
                  <tr key={h.id}>
                    <td>{h.id}</td>
                    <td>{h.movieName}</td>
                    <td>{h.name}</td>
                    <td>{h.phone}</td>
                    <td>{h.tickets}</td>
                    <td>{new Date(h.bookingDate).toLocaleString()}</td>
                    <td>
                      <Button variant="danger" size="sm" onClick={() => deleteOne(h.id)}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={clearHistory}>Clear History</Button>
          <Button variant="secondary" onClick={() => setShowHistory(false)}>Close</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default MyNavbar;
