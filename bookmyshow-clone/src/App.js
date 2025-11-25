// import React, { useEffect, useState } from "react";
// import axios from "axios";

// import NavBar from "./components/Navbar";
// import Home from "./pages/Home";
// import Footer from "./Footer";
// import BookingModal from "./components/BookingModal";

// function App() {
//   const [movies, setMovies] = useState([]);
//   const [selectedMovie, setSelectedMovie] = useState(null);
//   const [showBooking, setShowBooking] = useState(false);

//   const API_BASE = "http://localhost:5000";

//   // Load movies
//   useEffect(() => {
//     loadMovies();
//   }, []);

//   const loadMovies = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/movies`);
//       setMovies(res.data || []);
//     } catch (err) {
//       console.error("Movie load error:", err);
//       setMovies([]);
//     }
//   };

//   const handleSearch = async (query) => {
//     if (!query.trim()) return loadMovies();
//     try {
//       const res = await axios.get(`${API_BASE}/api/movies/search?q=${query}`);
//       setMovies(res.data || []);
//     } catch (err) {
//       console.error("Search error:", err);
//       setMovies([]);
//     }
//   };

//   const handleBook = (movie) => {
//     setSelectedMovie(movie);
//     setShowBooking(true);
//   };

//   const closeBooking = () => {
//     setShowBooking(false);
//     setSelectedMovie(null);
//   };

//   // This is passed to BookingModal as onConfirm
//  const confirmBooking = async (bookingData) => {
//   try {
//     await axios.post("http://localhost:5000/api/book", bookingData);
//     alert("Booking confirmed!");
//     closeBooking();
//   } catch (err) {
//     console.error("Booking Error:", err.response?.data || err.message);
//     alert("Booking Failed! Check backend connection.");
//   }
// };


//   return (
//     <div>
//       <NavBar onSearch={handleSearch} />
//       <Home movies={movies} onBook={handleBook} />
//       <Footer />

//       {selectedMovie && (
//         <BookingModal
//           show={showBooking}
//           handleClose={closeBooking}
//           movie={selectedMovie}
//           onConfirm={confirmBooking} // ✅ Make sure this is passed
//         />
//       )}
//     </div>
//   );
// }

// export default App;


import React, { useState, useEffect } from "react";
import NavBar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./Footer";
import BookingModal from "./components/BookingModal";
import LoginRegister from "./pages/LoginRegister";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showBooking, setShowBooking] = useState(false);

  const API_BASE = "http://localhost:5000";

  useEffect(() => {
    if (isLoggedIn) loadMovies();
  }, [isLoggedIn]);

  const loadMovies = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/movies`);
      const data = await res.json();
      setMovies(data || []);
    } catch (err) {
      console.error("Movie load error:", err);
      setMovies([]);
    }
  };

  // Called when login succeeds
  const handleLoginSuccess = (userData) => {
    setUser(userData);  // store user info
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  const handleBook = (movie) => {
    setSelectedMovie(movie);
    setShowBooking(true);
  };

  const closeBooking = () => {
    setShowBooking(false);
    setSelectedMovie(null);
  };

  const confirmBooking = async (bookingData) => {
    try {
      await fetch(`${API_BASE}/api/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });
      alert("Booking Confirmed!");
      closeBooking();
    } catch (err) {
      console.error("Booking failed:", err);
      alert("Booking Failed! Check backend connection.");
    }
  };

  // If user not logged in, show Login/Register form
  if (!isLoggedIn) {
    return <LoginRegister onLoginSuccess={handleLoginSuccess} />;
  }

  // Main app after login
  return (
    <div className="d-flex flex-column min-vh-100">
      <NavBar user={user} onLogout={handleLogout} />
      <div className="flex-fill container py-4">
        <Home movies={movies} onBook={handleBook} />
      </div>
      <Footer />
      {selectedMovie && (
        <BookingModal
          show={showBooking}
          handleClose={closeBooking}
          movie={selectedMovie}
          onConfirm={confirmBooking}
        />
      )}
    </div>
  );
}

export default App;
