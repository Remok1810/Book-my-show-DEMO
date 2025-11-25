// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");

// const movieRoutes = require("./routes/movieRoutes");
// const bookingRoutes = require("./routes/bookingRoutes");
// const historyRoutes = require("./routes/historyRoutes");

// const app = express();

// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api/movies", movieRoutes);
// app.use("/api/book", bookingRoutes);
// app.use("/api/history", historyRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const movieRoutes = require("./routes/movieRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const historyRoutes = require("./routes/historyRoutes");
const authRoutes = require("./routes/authRoutes"); // <-- new

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/movies", movieRoutes);
app.use("/api/book", bookingRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/auth", authRoutes); // <-- login/register routes

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
