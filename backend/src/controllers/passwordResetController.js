const pool = require('../config/db');
const nodemailer = require('nodemailer');
const crypto = require('crypto');
const bcrypt = require('bcrypt');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// FORGOT PASSWORD

const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: 'Email is required'
            });
        }

        const result = await pool.query(
            'SELECT id, email FROM users WHERE email = $1',
            [email]
        );

        // Same response whether account exists or not
        if (result.rows.length === 0) {
            return res.status(200).json({
                message: 'If an account exists, a password reset link will be sent.'
            });
        }

        const user = result.rows[0];

        const resetToken = crypto.randomBytes(32).toString('hex');

        const hashedToken = crypto
            .createHash('sha256')
            .update(resetToken)
            .digest('hex');

        const expiry = new Date(Date.now() + 15 * 60 * 1000);

        await pool.query(
            `UPDATE users
             SET reset_token_hash = $1,
                 reset_token_expires = $2
             WHERE id = $3`,
            [hashedToken, expiry, user.id]
        );

        const resetLink =
            `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: 'RateWise - Reset Your Password',
            html: `
                <div style="font-family:Arial;padding:25px;">
                    <h2 style="color:#6654e8;">RateWise</h2>

                    <h3>Password Reset Request</h3>

                    <p>
                        We received a request to reset your RateWise password.
                    </p>

                    <p>
                        Click the button below to create a new password.
                    </p>

                    <a href="${resetLink}"
                       style="
                       display:inline-block;
                       padding:13px 25px;
                       background:#6654e8;
                       color:white;
                       text-decoration:none;
                       border-radius:8px;">
                        Reset Password
                    </a>

                    <p>This link expires in 15 minutes.</p>

                    <p>If you did not request this, ignore this email.</p>
                </div>
            `
        });

        return res.status(200).json({
            message: 'If an account exists, a password reset link will be sent.'
        });

    } catch (error) {
        console.error('Forgot password error:', error.message);

        return res.status(500).json({
            message: 'Unable to process password reset request'
        });
    }
};


// RESET PASSWORD

const resetPassword = async (req, res) => {
    try {
        const { token, password } = req.body;

        if (!token || !password) {
            return res.status(400).json({
                message: 'Token and new password are required'
            });
        }

        const passwordRegex =
            /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                message: 'Password must be 8-16 characters with uppercase and special character'
            });
        }

        const hashedToken = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');

        const result = await pool.query(
            `SELECT id FROM users
             WHERE reset_token_hash = $1
             AND reset_token_expires > NOW()`,
            [hashedToken]
        );

        if (result.rows.length === 0) {
            return res.status(400).json({
                message: 'Reset link is invalid or expired'
            });
        }

        const userId = result.rows[0].id;

        const hashedPassword = await bcrypt.hash(password, 10);

        await pool.query(
            `UPDATE users
             SET password = $1,
                 reset_token_hash = NULL,
                 reset_token_expires = NULL
             WHERE id = $2`,
            [hashedPassword, userId]
        );

        return res.status(200).json({
            message: 'Password reset successfully. Please login.'
        });

    } catch (error) {
        console.error('Reset password error:', error.message);

        return res.status(500).json({
            message: 'Unable to reset password'
        });
    }
};

module.exports = {
    forgotPassword,
    resetPassword
};