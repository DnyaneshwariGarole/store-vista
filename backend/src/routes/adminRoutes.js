const express = require('express');
const router = express.Router();

const {
    authenticateToken,
    authorizeRole
} = require('../middleware/authMiddleware');

const {
    getDashboardStats,
    createUser,
    getAllUsers,
    createStore,
    getAllStores,
    getUserDetails
} = require('../controllers/adminController');

// Admin Dashboard Statistics
router.get(
    '/dashboard',
    authenticateToken,
    authorizeRole('ADMIN'),
    getDashboardStats
);

// Admin Create User
router.post(
    '/users',
    authenticateToken,
    authorizeRole('ADMIN'),
    createUser
);

// Admin View, Search, Filter and Sort Users
router.get(
    '/users',
    authenticateToken,
    authorizeRole('ADMIN'),
    getAllUsers
);

// Admin Create Store
router.post(
    '/stores',
    authenticateToken,
    authorizeRole('ADMIN'),
    createStore
);

// Admin View, Search, Filter and Sort Stores
router.get(
    '/stores',
    authenticateToken,
    authorizeRole('ADMIN'),
    getAllStores
);

// Admin View Individual User Details
router.get(
    '/users/:id',
    authenticateToken,
    authorizeRole('ADMIN'),
    getUserDetails
);

module.exports = router;