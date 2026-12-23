import React, { useState } from 'react';
import api from '../services/api';
import DashboardLayout from '../components/DashboardLayout';

const ChangePassword = () => {
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [showPassword, setShowPassword] = useState({
        current: false,
        new: false,
        confirm: false
    });

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const togglePassword = (field) => {
        setShowPassword({
            ...showPassword,
            [field]: !showPassword[field]
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setMessage('');

        if (formData.newPassword !== formData.confirmPassword) {
            setError('New password and confirm password do not match.');
            return;
        }

        const passwordRegex =
            /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

        if (!passwordRegex.test(formData.newPassword)) {
            setError(
                'Password must be 8-16 characters with uppercase and special character.'
            );
            return;
        }

        setLoading(true);

        try {
            const response = await api.put('/auth/change-password', formData);

            setMessage(
                response.data.message || 'Password updated successfully!'
            );

            setFormData({
                currentPassword: '',
                newPassword: '',
                confirmPassword: ''
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to change password.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout
            title="Change Password"
            subtitle="Keep your RateWise account secure."
        >
            <div className="change-password-container">

                <div className="change-password-card">

                    <div className="change-password-icon">
                        🔐
                    </div>

                    <h2>Update Your Password</h2>

                    <p className="change-password-description">
                        Enter your current password and create a new
                        secure password.
                    </p>

                    {error && (
                        <div className="error-message">{error}</div>
                    )}

                    {message && (
                        <div className="success-message">{message}</div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label>Current Password</label>

                            <div className="change-password-input">
                                <input
                                    type={showPassword.current ? 'text' : 'password'}
                                    name="currentPassword"
                                    placeholder="Enter current password"
                                    value={formData.currentPassword}
                                    onChange={handleChange}
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => togglePassword('current')}
                                >
                                    {showPassword.current ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>New Password</label>

                            <div className="change-password-input">
                                <input
                                    type={showPassword.new ? 'text' : 'password'}
                                    name="newPassword"
                                    placeholder="Enter new password"
                                    value={formData.newPassword}
                                    onChange={handleChange}
                                    minLength="8"
                                    maxLength="16"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => togglePassword('new')}
                                >
                                    {showPassword.new ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Confirm New Password</label>

                            <div className="change-password-input">
                                <input
                                    type={showPassword.confirm ? 'text' : 'password'}
                                    name="confirmPassword"
                                    placeholder="Confirm new password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => togglePassword('confirm')}
                                >
                                    {showPassword.confirm ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        <div className="password-requirements">
                            Password must contain:
                            <ul>
                                <li>8 to 16 characters</li>
                                <li>At least one uppercase letter</li>
                                <li>At least one special character</li>
                            </ul>
                        </div>

                        <button
                            type="submit"
                            className="primary-btn change-password-submit"
                            disabled={loading}
                        >
                            {loading ? 'Updating...' : 'Update Password'}
                        </button>

                    </form>

                </div>

            </div>
        </DashboardLayout>
    );
};

export default ChangePassword;