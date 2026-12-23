import React, { useEffect, useState } from 'react';
import api from '../services/api';
import DashboardLayout from '../components/DashboardLayout';

const UserRatings = () => {
    const [ratings, setRatings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchRatings = async () => {
            try {
                const response = await api.get('/user/ratings/my');

                setRatings(response.data.ratings || []);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    'Unable to load your ratings.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchRatings();
    }, []);

    return (
        <DashboardLayout
            title="My Ratings"
            subtitle="View all the ratings you have submitted."
        >
            {loading ? (
                <p>Loading your ratings...</p>
            ) : error ? (
                <div className="error-message">{error}</div>
            ) : (
                <>
                    <div className="my-ratings-summary">
                        <h2>{ratings.length}</h2>
                        <p>Total Ratings Submitted</p>
                    </div>

                    <div className="my-ratings-grid">

                        {ratings.map((item) => (
                            <div className="my-rating-card" key={item.id}>

                                <div className="my-rating-card-top">
                                    <div className="my-rating-store-icon">
                                        🏪
                                    </div>

                                    <span className="my-rating-badge">
                                        ⭐ {item.rating}/5
                                    </span>
                                </div>

                                <h2>{item.store_name}</h2>

                                <p className="my-rating-address">
                                    📍 {item.address}
                                </p>

                                <div className="my-rating-date">
                                    <span>Rating Date</span>

                                    <strong>
                                        {item.created_at
                                            ? new Date(item.created_at)
                                                .toLocaleDateString('en-IN')
                                            : '-'}
                                    </strong>
                                </div>

                            </div>
                        ))}

                    </div>

                    {ratings.length === 0 && (
                        <div className="my-ratings-empty">
                            <span>⭐</span>
                            <h2>No Ratings Yet</h2>
                            <p>
                                Explore stores and submit your first rating!
                            </p>
                        </div>
                    )}
                </>
            )}
        </DashboardLayout>
    );
};

export default UserRatings;