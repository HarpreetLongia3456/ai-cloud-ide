const express = require("express");

const cors = require("cors");

require("dotenv").config();

const connectDB = require("./config/db");

const aiRoutes = require("./routes/aiRoutes");

const authRoutes = require("./routes/authRoutes");

const codeRoutes = require("./routes/codeRoutes");

const converterRoutes = require("./routes/converterRoutes");

connectDB();

const app = express();

app.use(cors());

app.use(express.json());


// AI ROUTES

app.use("/api/ai", aiRoutes);


// AUTH ROUTES

app.use("/api/auth", authRoutes);


// CODE ROUTES

app.use("/api/code", codeRoutes);


// CONVERTER ROUTES

app.use(
  "/api/converter",
  converterRoutes
);


// TEST ROUTE

app.get("/", (req, res) => {

  res.send("Backend Running 🚀");

});


const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});