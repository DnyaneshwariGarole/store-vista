const express = require('express');
const router = express.Router();

const { changePassword } = require('../controllers/changePasswordController');
const { authenticateToken } = require('../middleware/authMiddleware');

const {
    signup,
    login
} = require('../controllers/authController');

const {
    forgotPassword,
    resetPassword
} = require('../controllers/passwordResetController');

// Authentication Routes
router.post('/signup', signup);
router.post('/login', login);

// Password Reset Routes
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

router.put('/change-password', authenticateToken, changePassword);

module.exports = router;