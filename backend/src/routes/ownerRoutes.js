const express = require('express');
const router = express.Router();

const {
    authenticateToken,
    authorizeRole
} = require('../middleware/authMiddleware');

const {
    getOwnerDashboard,
    getOwnerRatings
} = require('../controllers/ownerController');

// Owner Dashboard
router.get(
    '/dashboard',
    authenticateToken,
    authorizeRole('OWNER'),
    getOwnerDashboard
);

// View Ratings Received
router.get(
    '/ratings',
    authenticateToken,
    authorizeRole('OWNER'),
    getOwnerRatings
);

module.exports = router;