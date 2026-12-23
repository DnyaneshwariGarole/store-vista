const pool = require('../config/db');
const bcrypt = require('bcrypt');

const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword, confirmPassword } = req.body;

        // Check required fields
        if (!currentPassword || !newPassword || !confirmPassword) {
            return res.status(400).json({
                message: 'All fields are required.'
            });
        }

        // Check new password and confirm password
        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                message: 'New password and confirm password do not match.'
            });
        }

        // Password validation
        const passwordRegex =
            /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

        if (!passwordRegex.test(newPassword)) {
            return res.status(400).json({
                message: 'Password must be 8-16 characters with at least one uppercase letter and one special character.'
            });
        }

        // Get logged-in user
        const userId = req.user.id;

        const result = await pool.query(
            'SELECT id, password FROM users WHERE id = $1',
            [userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'User not found.'
            });
        }

        const user = result.rows[0];

        // Verify current password
        const isPasswordValid = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(400).json({
                message: 'Current password is incorrect.'
            });
        }

        // Prevent same password
        const isSamePassword = await bcrypt.compare(
            newPassword,
            user.password
        );

        if (isSamePassword) {
            return res.status(400).json({
                message: 'New password must be different from current password.'
            });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update password
        await pool.query(
            'UPDATE users SET password = $1 WHERE id = $2',
            [hashedPassword, userId]
        );

        return res.status(200).json({
            message: 'Password updated successfully!'
        });

    } catch (error) {
        console.error('Change Password Error:', error);

        return res.status(500).json({
            message: 'Unable to change password.'
        });
    }
};

module.exports = { changePassword };