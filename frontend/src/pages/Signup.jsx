import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
    const navigate = useNavigate();
    const { signup } = useAuth();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        address: ''
    });

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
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
        setMessage('');

        const name = formData.name.trim();
        const email = formData.email.trim();
        const password = formData.password;
        const address = formData.address.trim();

        if (name.length < 20 || name.length > 60) {
            setError('Name must contain 20 to 60 characters.');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError('Please enter a valid email address.');
            return;
        }

        if (!/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/.test(password)) {
            setError('Password must be 8-16 characters with at least one uppercase letter and one special character.');
            return;
        }

        if (address.length > 400) {
            setError('Address cannot exceed 400 characters.');
            return;
        }

        setLoading(true);

        try {
            const response = await signup({
                name,
                email,
                password,
                address
            });

            setMessage(response.message || 'Registration successful!');

            setTimeout(() => {
                navigate('/login');
            }, 1500);

        } catch (err) {
            setError(
                err.response?.data?.message || 'Registration failed.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">

                <div className="auth-logo">StoreVista</div>

                <h2 className="auth-title">Create Account</h2>

                <p className="auth-subtitle">
                    Join StoreVista and share your store experiences.
                </p>

                {error && (
                    <div className="error-message">{error}</div>
                )}

                {message && (
                    <div className="success-message">{message}</div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            minLength="20"
                            maxLength="60"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>

                        <div className="signup-password-box">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="Create your password"
                                value={formData.password}
                                onChange={handleChange}
                                minLength="8"
                                maxLength="16"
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

                        <small>
                            8-16 characters, at least one uppercase letter
                            and one special character.
                        </small>
                    </div>

                    <div className="form-group">
                        <label>Address</label>
                        <textarea
                            name="address"
                            placeholder="Enter your address"
                            value={formData.address}
                            onChange={handleChange}
                            maxLength="400"
                            rows="3"
                        />
                    </div>

                    <button
                        type="submit"
                        className="primary-btn"
                        disabled={loading}
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>

                </form>

                <div className="auth-footer">
                    Already have an account?{' '}
                    <Link to="/login">Login</Link>
                </div>

            </div>
        </div>
    );
};

export default Signup;