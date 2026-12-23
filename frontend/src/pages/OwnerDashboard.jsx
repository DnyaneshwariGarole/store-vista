import React, { useEffect, useState } from 'react';
import api from '../services/api';
import DashboardLayout from '../components/DashboardLayout';

const OwnerDashboard = () => {

    const [stats, setStats] = useState({
        total_stores: 0,
        total_ratings: 0,
        average_rating: 0
    });

    const [ratings, setRatings] = useState([]);

    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchDashboard = async (page = 1, searchValue = '') => {

        try {
            setLoading(true);
            setError('');

            const [dashboardResponse, ratingsResponse] =
                await Promise.all([

                    api.get('/owner/dashboard'),

                    api.get(
                        `/owner/ratings?page=${page}&limit=8&search=${encodeURIComponent(searchValue)}`
                    )

                ]);

            setStats(dashboardResponse.data);

            setRatings(
                ratingsResponse.data.ratings || []
            );

            setCurrentPage(
                ratingsResponse.data.currentPage || page
            );

            setTotalPages(
                ratingsResponse.data.totalPages || 1
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load owner dashboard.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard(1, '');
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchDashboard(1, search);
    };

    const handlePageChange = (page) => {
        fetchDashboard(page, search);
    };

    return (

        <DashboardLayout
            title="Owner Dashboard"
            subtitle="Track your store performance and customer feedback."
        >

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {/* STATISTICS */}

            <div className="owner-stats-grid">

                <div className="owner-stat-card purple-stat">

                    <div className="owner-stat-top">
                        <div className="owner-stat-icon">🏪</div>
                        <span>STORE OVERVIEW</span>
                    </div>

                    <h2>{stats.total_stores}</h2>

                    <p>Total Registered Stores</p>

                </div>

                <div className="owner-stat-card blue-stat">

                    <div className="owner-stat-top">
                        <div className="owner-stat-icon">👥</div>
                        <span>CUSTOMER ACTIVITY</span>
                    </div>

                    <h2>{stats.total_ratings}</h2>

                    <p>Total Customer Ratings</p>

                </div>

                <div className="owner-stat-card orange-stat">

                    <div className="owner-stat-top">
                        <div className="owner-stat-icon">⭐</div>
                        <span>PERFORMANCE</span>
                    </div>

                    <h2>
                        {Number(stats.average_rating || 0).toFixed(1)}
                        <small>/ 5</small>
                    </h2>

                    <p>Average Store Rating</p>

                </div>

            </div>

            {/* CUSTOMER RATINGS */}

            <section className="owner-reviews-section">

                <div className="owner-section-header">

                    <div>
                        <h2>Customer Reviews</h2>

                        <p>
                            View ratings and feedback from your customers.
                        </p>
                    </div>

                    <div className="owner-review-count">
                        {stats.total_ratings} Total Reviews
                    </div>

                </div>

                {/* SEARCH */}

                <form
                    className="owner-search-form"
                    onSubmit={handleSearch}
                >

                    <div className="owner-search-input">
                        <span>⌕</span>

                        <input
                            type="text"
                            placeholder="Search customer, email or store..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />
                    </div>

                    <button type="submit">
                        Search
                    </button>

                    <button
                        type="button"
                        className="owner-clear-btn"
                        onClick={() => {
                            setSearch('');
                            fetchDashboard(1, '');
                        }}
                    >
                        Clear
                    </button>

                </form>

                {/* TABLE */}

                {loading ? (

                    <div className="owner-loading">
                        <div className="owner-spinner"></div>
                        Loading customer reviews...
                    </div>

                ) : (

                    <div className="owner-table-wrapper">

                        <table className="owner-table">

                            <thead>
                                <tr>
                                    <th>CUSTOMER</th>
                                    <th>STORE</th>
                                    <th>RATING</th>
                                    <th>DATE</th>
                                </tr>
                            </thead>

                            <tbody>

                                {ratings.map((rating) => (

                                    <tr key={rating.id}>

                                        <td>
                                            <div className="owner-customer">

                                                <div className="customer-avatar">
                                                    {rating.name
                                                        ?.charAt(0)
                                                        .toUpperCase()}
                                                </div>

                                                <div>
                                                    <strong>
                                                        {rating.name}
                                                    </strong>

                                                    <span>
                                                        {rating.email}
                                                    </span>
                                                </div>

                                            </div>
                                        </td>

                                        <td>
                                            <span className="owner-store-name">
                                                {rating.store_name}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="rating-pill">
                                                ⭐ {rating.rating} / 5
                                            </span>
                                        </td>

                                        <td>
                                            {rating.created_at
                                                ? new Date(
                                                    rating.created_at
                                                ).toLocaleDateString('en-IN')
                                                : '-'}
                                        </td>

                                    </tr>

                                ))}

                                {ratings.length === 0 && (

                                    <tr>
                                        <td colSpan="4">
                                            <div className="owner-empty">
                                                <span>⭐</span>
                                                <h3>No customer reviews found</h3>
                                                <p>
                                                    Customer ratings will appear here.
                                                </p>
                                            </div>
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                )}

                {/* PAGINATION */}

                {!loading && ratings.length > 0 && (

                    <div className="owner-pagination">

                        <span>
                            Page {currentPage} of {totalPages}
                        </span>

                        <div>

                            <button
                                disabled={currentPage <= 1}
                                onClick={() =>
                                    handlePageChange(currentPage - 1)
                                }
                            >
                                ← Previous
                            </button>

                            <button
                                disabled={currentPage >= totalPages}
                                onClick={() =>
                                    handlePageChange(currentPage + 1)
                                }
                            >
                                Next →
                            </button>

                        </div>

                    </div>

                )}

            </section>

        </DashboardLayout>
    );
};

export default OwnerDashboard;