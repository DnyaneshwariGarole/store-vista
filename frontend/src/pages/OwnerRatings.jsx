import React, { useEffect, useState } from 'react';
import api from '../services/api';
import DashboardLayout from '../components/DashboardLayout';

const OwnerRatings = () => {
    const [ratings, setRatings] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchRatings = async (searchValue = '') => {
        try {
            setLoading(true);

            const response = await api.get(
                `/owner/ratings?search=${encodeURIComponent(searchValue)}&limit=100`
            );

            setRatings(response.data.ratings || []);
            setError('');

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load customer ratings.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRatings();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchRatings(search);
    };

    return (
        <DashboardLayout
            title="Customer Ratings"
            subtitle="See what customers think about your stores."
        >
            <form className="management-search" onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Search customer, email or store..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button type="submit">Search</button>
            </form>

            {loading ? (
                <p>Loading customer ratings...</p>
            ) : error ? (
                <div className="error-message">{error}</div>
            ) : (
                <>
                    <div className="management-count">
                        Total Customer Ratings: {ratings.length}
                    </div>

                    <div className="management-grid">
                        {ratings.map((item) => (
                            <div className="management-card" key={item.id}>
                                <div className="management-card-top">
                                    <div className="management-avatar customer-avatar-icon">
    {item.name?.trim()
        ? item.name.trim().charAt(0).toUpperCase()
        : '👤'}
</div>

                                    <span className="management-rating">
                                        ⭐ {item.rating}/5
                                    </span>
                                </div>

                                <h3>{item.name}</h3>

                                <p>✉ {item.email}</p>

                                <p>
                                    <strong>Store:</strong> {item.store_name}
                                </p>

                                <div className="management-card-footer">
                                    <span>Customer Review</span>

                                    <span>
                                        {item.created_at
                                            ? new Date(item.created_at)
                                                .toLocaleDateString('en-IN')
                                            : '-'}
                                    </span>
                                </div>
                            </div>
                        ))}

                        {ratings.length === 0 && (
                            <p>No customer ratings found.</p>
                        )}
                    </div>
                </>
            )}
        </DashboardLayout>
    );
};

export default OwnerRatings;