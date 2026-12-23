const pool = require('../config/db');

// 1. OWNER DASHBOARD
const getOwnerDashboard = async (req, res) => {
    try {
        const ownerId = req.user.id;

        const result = await pool.query(
            `SELECT
                COUNT(DISTINCT s.id) AS total_stores,
                COUNT(r.id) AS total_ratings,
                COALESCE(AVG(r.rating), 0) AS average_rating
             FROM stores s
             LEFT JOIN ratings r ON s.id = r.store_id
             WHERE s.owner_id = $1`,
            [ownerId]
        );

        res.status(200).json({
            message: 'Owner dashboard fetched successfully',
            dashboard: result.rows[0]
        });

    } catch (error) {
        console.error('Owner dashboard error:', error.message);

        res.status(500).json({
            message: 'Internal server error'
        });
    }
};


// 2. VIEW ALL RATINGS RECEIVED BY OWNER'S STORES
const getOwnerRatings = async (req, res) => {
    try {
        const ownerId = req.user.id;

        const {
            search = '',
            page = 1,
            limit = 10
        } = req.query;

        const pageNumber = Math.max(parseInt(page) || 1, 1);
        const limitNumber = Math.min(
            Math.max(parseInt(limit) || 10, 1),
            100
        );

        const offset = (pageNumber - 1) * limitNumber;

        const values = [ownerId];
        let searchCondition = '';

        if (search.trim()) {
            values.push(`%${search.trim()}%`);

            searchCondition = `
                AND (
                    u.name ILIKE $2
                    OR u.email ILIKE $2
                    OR s.name ILIKE $2
                )
            `;
        }

        const countResult = await pool.query(
            `SELECT COUNT(*)
             FROM ratings r
             JOIN stores s ON r.store_id = s.id
             JOIN users u ON r.user_id = u.id
             WHERE s.owner_id = $1
             ${searchCondition}`,
            values
        );

        const result = await pool.query(
            `SELECT
                r.id AS rating_id,
                r.rating,
                r.created_at,
                r.updated_at,
                u.id AS customer_id,
                u.name AS customer_name,
                u.email AS customer_email,
                s.id AS store_id,
                s.name AS store_name
             FROM ratings r
             JOIN stores s ON r.store_id = s.id
             JOIN users u ON r.user_id = u.id
             WHERE s.owner_id = $1
             ${searchCondition}
             ORDER BY r.updated_at DESC
             LIMIT $${values.length + 1}
             OFFSET $${values.length + 2}`,
            [...values, limitNumber, offset]
        );

        res.status(200).json({
            totalRatings: Number(countResult.rows.length > 0
                ? countResult.rows.length
                : 0),
            totalRecords: Number(countResult.rows.length >= 0
                ? countResult.rows.length
                : 0),
            currentPage: pageNumber,
            totalPages: Math.ceil(
                Number(countResult.rows[0]?.count || 0) / limitNumber
            ),
            ratings: result.rows
        });

    } catch (error) {
        console.error('Owner ratings error:', error.message);

        res.status(500).json({
            message: 'Internal server error'
        });
    }
};


module.exports = {
    getOwnerDashboard,
    getOwnerRatings
};