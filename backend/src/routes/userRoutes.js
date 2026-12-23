const express = require('express');
const router = express.Router();

const {
    authenticateToken,
    authorizeRole
} = require('../middleware/authMiddleware');

const {
    getAllStores,
    getStoreDetails,
    submitRating,
    getMyRatings
} = require('../controllers/userController');

// View all stores and search stores
router.get(
    '/stores',
    authenticateToken,
    authorizeRole('USER'),
    getAllStores
);

// View individual store details
router.get(
    '/stores/:id',
    authenticateToken,
    authorizeRole('USER'),
    getStoreDetails
);

// Submit or update rating
router.post(
    '/ratings',
    authenticateToken,
    authorizeRole('USER'),
    submitRating
);

// View my ratings
router.get(
    '/ratings/my',
    authenticateToken,
    authorizeRole('USER'),
    getMyRatings
);

module.exports = router;