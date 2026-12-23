import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage('');
        setError('');
        setLoading(true);

        try {
            const response = await api.post(
                '/auth/forgot-password',
                { email }
            );

            setMessage(response.data.message);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to send reset link'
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
                        ACCOUNT RECOVERY
                    </span>

                    <h1>
                        Your account.
                        <br />
                        <span>Your control.</span>
                    </h1>

                    <p>
                        Recover access to your RateWise account
                        securely and continue your experience.
                    </p>
                </div>

                <div className="brand-footer">
                    © 2026 RateWise. All rights reserved.
                </div>
            </section>

            <section className="login-form-panel">

                <div className="login-form-wrapper">

                    <div className="login-heading">
                        <span className="welcome-label">
                            PASSWORD RECOVERY
                        </span>

                        <h2>Forgot Password?</h2>

                        <p>
                            Enter your registered email address.
                            We will send you a password reset link.
                        </p>
                    </div>

                    {message && (
                        <div className="success-message">
                            {message}
                        </div>
                    )}

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="login-input-group">
                            <label>Email Address</label>

                            <div className="login-input-box">
                                <span>✉</span>

                                <input
                                    type="email"
                                    placeholder="Enter your registered email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    required
                                />
                            </div>
                        </div>

                        <button
                            className="login-submit-btn"
                            disabled={loading}
                        >
                            {loading
                                ? 'Sending...'
                                : 'Send Reset Link →'}
                        </button>

                    </form>

                    <div className="login-register">
                        Remember your password?
                        <Link to="/login"> Back to Login</Link>
                    </div>

                </div>

            </section>
        </div>
    );
};

export default ForgotPassword;