require('dotenv').config();

const express = require('express');
const cors = require('cors');

require('./config/db');

const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const userRoutes = require('./routes/userRoutes');
const ownerRoutes = require('./routes/ownerRoutes');
const app = express();

const {authenticateToken,authorizeRole} = require('./middleware/authMiddleware');

// Protected Test API
app.get('/api/auth/profile', authenticateToken, (req, res) => {
    res.status(200).json({
        message: 'Authentication successful!',
        user: req.user
    });
});

app.use(cors());
app.use(express.json());

// Home API
app.get('/', (req, res) => {
    res.send('RateWise Backend is running successfully!');
});

// Database Test API
app.get('/api/test-db', async (req, res) => {
    const pool = require('./config/db');

    try {
        const result = await pool.query(
            'SELECT current_database()'
        );

        res.status(200).json({
            success: true,
            message: 'Database connected successfully!',
            database: result.rows[0].current_database
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});




// Authentication Routes
app.use('/api/auth', authRoutes);

app.use('/api/admin', adminRoutes);

app.use('/api/user', userRoutes);

app.use('/api/owner', ownerRoutes);

module.exports = app;