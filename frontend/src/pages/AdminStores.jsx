import React, { useEffect, useState } from 'react';
import api from '../services/api';
import DashboardLayout from '../components/DashboardLayout';

const AdminStores = () => {
    const [stores, setStores] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchStores = async (searchValue = '') => {
        try {
            setLoading(true);

            const response = await api.get(
                `/admin/stores?search=${encodeURIComponent(searchValue)}&limit=100`
            );

            setStores(response.data.stores || []);
            setError('');

        } catch (err) {
            setError(err.response?.data?.message || 'Unable to load stores.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStores();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchStores(search);
    };

    return (
        <DashboardLayout
            title="All Stores"
            subtitle="Explore all registered stores and their performance."
        >
            <form className="management-search" onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Search store by name, email or address..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button type="submit">Search Stores</button>
            </form>

            {loading ? (
                <p>Loading stores...</p>
            ) : error ? (
                <div className="error-message">{error}</div>
            ) : (
                <>
                    <div className="management-count">
                        Total Stores: {stores.length}
                    </div>

                    <div className="management-grid">
                        {stores.map((store) => (
                            <div className="management-card" key={store.id}>
                                <div className="management-card-top">
                                    <div className="management-avatar">
                                        🏪
                                    </div>

                                    <span className="management-rating">
                                        ⭐ {Number(store.average_rating || 0).toFixed(1)}/5
                                    </span>
                                </div>

                                <h3>{store.name}</h3>

                                <p>✉ {store.email}</p>

                                <p>📍 {store.address}</p>

                                <p>
                                    <strong>Owner:</strong>{' '}
                                    {store.owner_name || 'Not available'}
                                </p>

                                <div className="management-card-footer">
                                    <span>Store ID: #{store.id}</span>
                                    <span>{store.total_ratings || 0} Ratings</span>
                                </div>
                            </div>
                        ))}

                        {stores.length === 0 && (
                            <p>No stores found.</p>
                        )}
                    </div>
                </>
            )}
        </DashboardLayout>
    );
};

export default AdminStores;