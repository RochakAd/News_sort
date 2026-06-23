const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Essential Middleware
app.use(cors());
app.use(express.json()); // Parses incoming JSON request bodies

// Test Route
app.get('/', (req, res) => {
    res.json({ message: "Server is running smoothly!" });
});

// Bind Server to Port
app.listen(PORT, () => {
    console.log(`Server is operating on port ${PORT}`);
});
