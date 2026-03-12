require("dotenv").config();

const express = require("express");
const app = express();
const cors = require("cors");

const PORT = process.env.PORT || 5000;

const db = require("../backend/db/connect");
const userRoutes = require("../backend/routes/user");
const produoutes = require("../backend/routes/product")

db();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth/user", userRoutes);


app.use("/uploads",express.static("uploads"));
app.use("/api/auth/product", produoutes);


app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});