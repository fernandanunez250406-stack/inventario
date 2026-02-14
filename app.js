require("dotenv").config();
const express = require("express");

const connectDB = require("./db");
const productRoutes = require("./rutas");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

connectDB();

// LOGIN → genera token con rol
app.post("/login", (req, res) => {
  const { username, role } = req.body;

  const token = jwt.sign(
    { username, role },
    process.env.SECRET_KEY,
    { expiresIn: "1h" }
  );

  res.json({ token });
});

app.use("/products", productRoutes);

module.exports = app;
