
const express = require('express');
const bcrypt = require('bcrypt');
const db = require('./database');

const router = express.Router();

// User registration
router.post('/register', async (req, res) => {
    try {
        const { full_name, email, password } = req.body;

        // Validate required fields
        if (!full_name || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required.'
            });
        }

        if (full_name.trim().length < 2) {
            return res.status(400).json({
                message: 'Please enter a valid full name.'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: 'Please enter a valid email address.'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must contain at least 8 characters.'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Save user in MySQL
        const sql = `
            INSERT INTO users (full_name, email, password)
            VALUES (?, ?, ?)
        `;

        await db.execute(sql, [
            full_name.trim(),
            normalizedEmail,
            hashedPassword
        ]);

        return res.status(201).json({
            message: 'Registration successful!'
        });

    } catch (error) {

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'This email is already registered.'
            });
        }

        console.error('Registration error:', error);

        return res.status(500).json({
            message: 'Registration failed. Please try again.'
        });
    }
});

module.exports = router;