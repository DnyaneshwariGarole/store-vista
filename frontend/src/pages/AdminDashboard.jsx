import React, { useEffect, useState } from 'react';
import api from '../services/api';
import DashboardLayout from '../components/DashboardLayout';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalStores: 0,
        totalRatings: 0
    });

    const [users, setUsers] = useState([]);
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const [statsRes, usersRes, storesRes] = await Promise.all([
                    api.get('/admin/dashboard'),
                    api.get('/admin/users?limit=5'),
                    api.get('/admin/stores?limit=5')
                ]);

                setStats(statsRes.data);
                setUsers(usersRes.data.users || []);
                setStores(storesRes.data.stores || []);

            } catch (err) {
                setError('Unable to load dashboard data.');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    return (
        <DashboardLayout
            title="Admin Dashboard"
            subtitle="Welcome back! Here is your platform overview."
        >
            {loading ? (
                <p>Loading dashboard...</p>
            ) : error ? (
                <div className="error-message">{error}</div>
            ) : (
                <>
                    <div className="dashboard-grid">

                        <div className="dashboard-card">
                            <h3>Total Users</h3>
                            <h1>{stats.totalUsers}</h1>
                            <p>Registered customers</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>Total Stores</h3>
                            <h1>{stats.totalStores}</h1>
                            <p>Registered stores</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>Total Ratings</h3>
                            <h1>{stats.totalRatings}</h1>
                            <p>Ratings submitted</p>
                        </div>

                    </div>

                    <section className="dashboard-section">
                        <h2>Recent Users</h2>

                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {users.map(user => (
                                        <tr key={user.id}>
                                            <td>{user.name}</td>
                                            <td>{user.email}</td>
                                            <td>
                                                <span className="role-badge">
                                                    {user.role}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}

                                    {users.length === 0 && (
                                        <tr>
                                            <td colSpan="3">No users found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="dashboard-section">
                        <h2>Registered Stores</h2>

                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Store Name</th>
                                        <th>Email</th>
                                        <th>Owner</th>
                                        <th>Average Rating</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {stores.map(store => (
                                        <tr key={store.id}>
                                            <td>{store.name}</td>
                                            <td>{store.email}</td>
                                            <td>{store.owner_name}</td>
                                            <td>
                                                ⭐ {Number(store.average_rating || 0).toFixed(1)}
                                            </td>
                                        </tr>
                                    ))}

                                    {stores.length === 0 && (
                                        <tr>
                                            <td colSpan="4">No stores found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </>
            )}
        </DashboardLayout>
    );
};

export default AdminDashboard;