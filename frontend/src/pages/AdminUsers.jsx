import React, { useEffect, useState } from 'react';
import api from '../services/api';
import DashboardLayout from '../components/DashboardLayout';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [role, setRole] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchUsers = async (searchValue = '', roleValue = '') => {
        try {
            setLoading(true);

            const response = await api.get(
                `/admin/users?search=${encodeURIComponent(searchValue)}&role=${encodeURIComponent(roleValue)}&limit=100`
            );

            setUsers(response.data.users || []);
            setError('');

        } catch (err) {
            setError(err.response?.data?.message || 'Unable to load users.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchUsers(search, role);
    };

    return (
        <DashboardLayout
            title="All Users"
            subtitle="Manage and explore all registered platform users."
        >
            <form className="management-search" onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                >
                    <option value="">All Roles</option>
                    <option value="USER">Normal User</option>
                    <option value="OWNER">Store Owner</option>
                    <option value="ADMIN">Administrator</option>
                </select>

                <button type="submit">Search</button>
            </form>

            {loading ? (
                <p>Loading users...</p>
            ) : error ? (
                <div className="error-message">{error}</div>
            ) : (
                <>
                    <div className="management-count">
                        Total Users: {users.length}
                    </div>

                    <div className="management-grid">
                        {users.map((user) => (
                            <div className="management-card" key={user.id}>
                                <div className="management-card-top">
                                    <div className="management-avatar">
                                        {user.name?.charAt(0).toUpperCase()}
                                    </div>

                                    <span className="management-role">
                                        {user.role}
                                    </span>
                                </div>

                                <h3>{user.name}</h3>

                                <p>✉ {user.email}</p>

                                <p>📍 {user.address || 'Address not available'}</p>

                                <div className="management-card-footer">
                                    User ID: #{user.id}
                                </div>
                            </div>
                        ))}

                        {users.length === 0 && (
                            <p>No users found.</p>
                        )}
                    </div>
                </>
            )}
        </DashboardLayout>
    );
};

export default AdminUsers;