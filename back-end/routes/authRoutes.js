const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { sql, query } = require("../db");

// REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: "All fields are required" });

  try {
    // Check if user already exists
    const existing = await query("SELECT * FROM Users WHERE Email = @Email", [
      { name: "Email", type: sql.VarChar, value: email },
    ]);
    if (existing.recordset.length > 0)
      return res.status(400).json({ message: "Email already registered" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user
    await query(
      "INSERT INTO Users (Name, Email, Password) VALUES (@Name, @Email, @Password)",
      [
        { name: "Name", type: sql.VarChar, value: name },
        { name: "Email", type: sql.VarChar, value: email },
        { name: "Password", type: sql.VarChar, value: hashedPassword },
      ]
    );

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "All fields are required" });

  try {
    const result = await query("SELECT * FROM Users WHERE Email = @Email", [
      { name: "Email", type: sql.VarChar, value: email },
    ]);

    const user = result.recordset[0];
    if (!user)
      return res.status(400).json({ message: "Invalid email or password" });

    // Compare password
    const isMatch = await bcrypt.compare(password, user.Password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    // Generate JWT
    const token = jwt.sign(
      { id: user.Id, name: user.Name, email: user.Email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token, user: { id: user.Id, name: user.Name, email: user.Email } });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
