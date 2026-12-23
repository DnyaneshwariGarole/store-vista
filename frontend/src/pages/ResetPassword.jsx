import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api';

const ResetPassword = () => {
    const [searchParams] = useSearchParams();

    const token = searchParams.get('token');

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage('');
        setError('');

        if (!token) {
            setError('Invalid password reset link.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setLoading(true);

        try {
            const response = await api.post(
                '/auth/reset-password',
                {
                    token,
                    password
                }
            );

            setMessage(response.data.message);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to reset password'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <section className="login-brand-panel">
                <div className="login-brand-logo">
                    <div className="login-logo-icon">R</div>
                    StoreVista
                </div>

                <div className="brand-content">
                    <span className="brand-tagline">
                        SECURE YOUR ACCOUNT
                    </span>

                    <h1>
                        A fresh start.
                        <br />
                        <span>A secure account.</span>
                    </h1>

                    <p>
                        Create a new password to securely
                        access your StoreVista account.
                    </p>
                </div>

                <div className="brand-footer">
                    © 2026 StoreVista. All rights reserved.
                </div>
            </section>

            <section className="login-form-panel">

                <div className="login-form-wrapper">

                    <div className="login-heading">
                        <span className="welcome-label">
                            NEW PASSWORD
                        </span>

                        <h2>Reset Password</h2>

                        <p>Create a strong new password.</p>
                    </div>

                    {message && (
                        <div className="success-message">
                            {message}
                            <br />
                            <Link to="/login">Go to Login</Link>
                        </div>
                    )}

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="login-input-group">
                            <label>New Password</label>

                            <div className="login-input-box">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter new password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    minLength="8"
                                    maxLength="16"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        <div className="login-input-group">
                            <label>Confirm Password</label>

                            <div className="login-input-box">
                                <input
                                    type="password"
                                    placeholder="Confirm new password"
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(e.target.value)
                                    }
                                    minLength="8"
                                    maxLength="16"
                                    required
                                />
                            </div>
                        </div>

                        <p className="password-hint">
                            8–16 characters, at least one uppercase
                            letter and one special character.
                        </p>

                        <button
                            className="login-submit-btn"
                            disabled={loading || !!message}
                        >
                            {loading ? 'Updating...' : 'Update Password →'}
                        </button>

                    </form>

                </div>

            </section>
        </div>
    );
};

export default ResetPassword;