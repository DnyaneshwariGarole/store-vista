import React, { useEffect, useState } from 'react';
import api from '../services/api';
import DashboardLayout from '../components/DashboardLayout';

const UserDashboard = () => {
    const [stores, setStores] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const fetchStores = async (searchValue = '') => {
        try {
            setLoading(true);

            const response = await api.get(
                `/user/stores?search=${encodeURIComponent(searchValue)}`
            );

            setStores(response.data.stores || []);
            setError('');

        } catch (err) {
            setError('Unable to load stores.');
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

    const handleRating = async (storeId, rating) => {
        try {
            setMessage('');

            await api.post('/user/ratings', {
                store_id: storeId,
                rating: Number(rating)
            });

            setMessage('Your rating has been submitted successfully!');

            fetchStores(search);

        } catch (err) {
            setError(
                err.response?.data?.message || 'Unable to submit rating.'
            );
        }
    };

    return (
        <DashboardLayout
            title="Explore Stores"
            subtitle="Discover stores and share your experience."
        >
            {message && (
                <div className="success-message">{message}</div>
            )}

            {error && (
                <div className="error-message">{error}</div>
            )}

            <form className="search-box" onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Search stores by name or address..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button className="primary-btn" type="submit">
                    Search Stores
                </button>
            </form>

            {loading ? (
                <p className="loading-text">Loading stores...</p>
            ) : (
                <div className="store-grid">

                    {stores.map(store => (
                        <div className="store-card" key={store.id}>

                            <div className="store-icon">🏪</div>

                            <h2>{store.name}</h2>

                            <p>{store.address}</p>

                            <div className="store-rating-row">
                                <strong>
                                    ⭐ {Number(store.average_rating || 0).toFixed(1)}
                                </strong>

                                <span>
                                    {store.total_ratings || 0} ratings
                                </span>
                            </div>

                            <div className="my-rating">
                                My Rating: {store.my_rating || 'Not rated'}
                            </div>

                            <label className="rating-label">
                                Rate this store
                            </label>

                            <select
                                value={store.my_rating || ''}
                                onChange={(e) =>
                                    handleRating(store.id, e.target.value)
                                }
                            >
                                <option value="" disabled>
                                    Select rating
                                </option>

                                <option value="1">1 - Poor</option>
                                <option value="2">2 - Fair</option>
                                <option value="3">3 - Good</option>
                                <option value="4">4 - Very Good</option>
                                <option value="5">5 - Excellent</option>
                            </select>

                        </div>
                    ))}

                    {stores.length === 0 && (
                        <p>No stores found.</p>
                    )}

                </div>
            )}
        </DashboardLayout>
    );
};

export default UserDashboard;