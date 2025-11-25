import React, { useState } from "react";
import { Container, Col, Form, Button, Card, Spinner } from "react-bootstrap";
import "./LoginRegister.css";

function LoginRegister({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Movie images for slider
  const movies = [
    "/images/avengers.png",
    "/images/spiderman.png",
    "/images/ironman.png",
    "/images/thor.png"
  ];

  const API_BASE = "http://localhost:5000/api/auth";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let res, data;
      if (isLogin) {
        res = await fetch(`${API_BASE}/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        data = await res.json();
        if (res.ok) {
          localStorage.setItem("token", data.token);
          onLoginSuccess(data.user);
        } else {
          alert(data.message || "Login failed");
        }
      } else {
        res = await fetch(`${API_BASE}/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });
        data = await res.json();
        if (res.ok) {
          alert("Registration successful! Please login.");
          setIsLogin(true);
          setName("");
          setEmail("");
          setPassword("");
        } else {
          alert(data.message || "Registration failed");
        }
      }
    } catch (err) {
      console.error("Server error:", err);
      alert("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-header">BookMyShow</div>
      <Container className="login-content">
        {/* Left Column: Form */}
        <Col className="login-form-col">
          <Card>
            <Card.Body>
              <h3 className="text-center mb-4">{isLogin ? "Login" : "Register"}</h3>
              <Form onSubmit={handleSubmit}>
                {!isLogin && (
                  <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Enter your name"
                    />
                  </Form.Group>
                )}
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter your email"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Enter your password"
                  />
                </Form.Group>

                <Button variant="primary" type="submit" className="w-100" disabled={loading}>
                  {loading ? <Spinner animation="border" size="sm" /> : isLogin ? "Login" : "Register"}
                </Button>
              </Form>

              <div className="text-center mt-3">
                <Button variant="link" onClick={() => setIsLogin(!isLogin)}>
                  {isLogin ? "Create an account" : "Already have an account?"}
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Right Column: Sliding Movies */}
        <Col className="login-movies-col">
          <div className="movie-slider">
            <div className="slider-track">
              {movies.map((movie, idx) => (
                <div className="slide" key={idx}>
                  <img src={movie} alt="Movie" />
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {movies.map((movie, idx) => (
                <div className="slide" key={`dup-${idx}`}>
                  <img src={movie} alt="Movie" />
                </div>
              ))}
            </div>
          </div>
        </Col>
      </Container>
    </div>
  );
}

export default LoginRegister;
