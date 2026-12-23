import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const user = await login(
                formData.email,
                formData.password
            );

            if (user.role === 'ADMIN') navigate('/admin');
            else if (user.role === 'USER') navigate('/user');
            else if (user.role === 'OWNER') navigate('/owner');

        } catch (error) {
            setError(
                error.response?.data?.message || 'Invalid email or password'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            {/* LEFT BRANDING SECTION */}

            <section className="login-brand-panel">

                <div className="login-brand-logo">
                    <div className="login-logo-icon">R</div>
                    StoreVista
                </div>

                <div className="brand-content">

                    <span className="brand-tagline">
                        SMART RATINGS. BETTER DECISIONS.
                    </span>

                    <h1>
                        Discover the best.
                        <br />
                        <span>Rate what matters.</span>
                    </h1>

                    <p>
                        Your trusted platform to discover stores,
                        share genuine experiences and make
                        smarter shopping decisions.
                    </p>

                    <div className="brand-features">

                        <div className="brand-feature">
                            <span>✦</span>
                            Discover trusted stores
                        </div>

                        <div className="brand-feature">
                            <span>★</span>
                            Share your experience
                        </div>

                        <div className="brand-feature">
                            <span>✓</span>
                            Make better decisions
                        </div>

                    </div>

                </div>

                <div className="brand-footer">
                    © 2026 StoreVista. All rights reserved.
                </div>

                <div className="brand-circle circle-one"></div>
                <div className="brand-circle circle-two"></div>

            </section>

            {/* RIGHT LOGIN SECTION */}

            <section className="login-form-panel">

                <div className="login-form-wrapper">

                    <div className="mobile-brand">
                        <div className="login-logo-icon">R</div>
                        StoreVista
                    </div>

                    <div className="login-heading">
                        <span className="welcome-label">
                            WELCOME BACK
                        </span>

                        <h2>Sign in to your account</h2>

                        <p>
                            Enter your details to access your dashboard.
                        </p>
                    </div>

                    {error && (
                        <div className="login-error">
                            ⚠ {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="login-input-group">

                            <label>Email Address</label>

                            <div className="login-input-box">
                                <span>✉</span>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email address"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        <div className="login-input-group">

                            <label>Password</label>

                            <div className="login-input-box">
                                <span>♙</span>

                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>


                        </div>


                        {/* FORGOT PASSWORD */}

                        <div className="forgot-password-link">
                            <Link to="/forgot-password">
                                Forgot Password?
                            </Link>
                        </div>
                        <button
                            type="submit"
                            className="login-submit-btn"
                            disabled={loading}
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                            {!loading && <span>→</span>}
                        </button>
                    </form>

            <div className="login-divider">
                        <span>NEW TO STOREVISTA?</span>
                    </div>

                    <div className="login-register">
                        Don't have an account?
                        <Link to="/signup"> Create Account</Link>
                    </div>

                    <div className="login-security">
                        🔒 Your account information is secure.
                    </div>

                </div>

            </section>

        </div>
    );
};

export default Login;