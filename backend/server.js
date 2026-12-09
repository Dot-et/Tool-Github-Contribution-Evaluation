
const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();

// Parse JSON requests
app.use(express.json());

// Serve frontend files
app.use(express.static(
    path.join(__dirname, '../frontend')
));

// Registration API
const authRoutes = require('./auth');
app.use('/api', authRoutes);

// Home page
app.get('/', (req, res) => {
    res.sendFile(
        path.join(__dirname, '../frontend/register.html')
    );
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});