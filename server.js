const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const questionRoutes = require("./routes/questionRoutes");

app.use("/api/questions", questionRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Interview Questions API is Running");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});