
const express = require('express');
const dotenv = require('dotenv');

const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Connect database
connectDB();

// Student routes
app.use('/students', studentRoutes);

// Home route
app.get('/', (req, res) => {
    res.send("Student Management API is Running");
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
