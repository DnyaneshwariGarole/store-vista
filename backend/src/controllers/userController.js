const pool = require('../config/db');

// 1. VIEW ALL STORES WITH RATINGS
const getAllStores = async (req, res) => {
    try {
        const {
            search = '',
            sortBy = 'name',
            order = 'ASC',
            page = 1,
            limit = 10
        } = req.query;

        const pageNumber = Math.max(parseInt(page) || 1, 1);
        const limitNumber = Math.min(
            Math.max(parseInt(limit) || 10, 1),
            100
        );

        const offset = (pageNumber - 1) * limitNumber;

        const allowedSort = {
            name: 's.name',
            rating: 'average_rating'
        };

        const sortColumn = allowedSort[sortBy] || 's.name';
        const sortOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

        const values = [];
        let whereClause = '';

        if (search.trim()) {
            values.push(`%${search.trim()}%`);
            whereClause = `
                WHERE s.name ILIKE $1
                OR s.address ILIKE $1
            `;
        }

        const countResult = await pool.query(
            `SELECT COUNT(*) FROM stores s ${whereClause}`,
            values
        );

        const result = await pool.query(
            `SELECT
                s.id,
                s.name,
                s.email,
                s.address,
                COALESCE(AVG(r.rating), 0) AS average_rating,
                COUNT(r.id) AS total_ratings,
                MAX(r.rating) FILTER (
                    WHERE r.user_id = $${values.length + 1}
                ) AS my_rating
             FROM stores s
             LEFT JOIN ratings r ON s.id = r.store_id
             ${whereClause}
             GROUP BY s.id
             ORDER BY ${sortColumn} ${sortOrder}
             LIMIT $${values.length + 2}
             OFFSET $${values.length + 3}`,
            [...values, req.user.id, limitNumber, offset]
        );

        res.status(200).json({
            totalStores: Number(countResult.rows[0].count),
            currentPage: pageNumber,
            totalPages: Math.ceil(
                Number(countResult.rows[0].count) / limitNumber
            ),
            stores: result.rows
        });

    } catch (error) {
        console.error('Get stores error:', error.message);
        res.status(500).json({
            message: 'Internal server error'
        });
    }
};


// 2. VIEW INDIVIDUAL STORE DETAILS
const getStoreDetails = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^\d+$/.test(id) || Number(id) < 1) {
            return res.status(400).json({
                message: 'Invalid store ID'
            });
        }

        const result = await pool.query(
            `SELECT
                s.id,
                s.name,
                s.email,
                s.address,
                COALESCE(AVG(r.rating), 0) AS average_rating,
                COUNT(r.id) AS total_ratings,
                MAX(r.rating) FILTER (
                    WHERE r.user_id = $2
                ) AS my_rating
             FROM stores s
             LEFT JOIN ratings r ON s.id = r.store_id
             WHERE s.id = $1
             GROUP BY s.id`,
            [id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Store not found'
            });
        }

        res.status(200).json({
            message: 'Store details fetched successfully',
            store: result.rows[0]
        });

    } catch (error) {
        console.error('Get store details error:', error.message);
        res.status(500).json({
            message: 'Internal server error'
        });
    }
};


// 3. SUBMIT OR UPDATE RATING
const submitRating = async (req, res) => {
    try {
        const { store_id, rating } = req.body;

        if (!store_id || !rating) {
            return res.status(400).json({
                message: 'Store ID and rating are required'
            });
        }

        if (!Number.isInteger(Number(store_id)) || Number(store_id) < 1) {
            return res.status(400).json({
                message: 'Invalid store ID'
            });
        }

        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            return res.status(400).json({
                message: 'Rating must be an integer between 1 and 5'
            });
        }

        const store = await pool.query(
            'SELECT id FROM stores WHERE id = $1',
            [store_id]
        );

        if (store.rows.length === 0) {
            return res.status(404).json({
                message: 'Store not found'
            });
        }

        const result = await pool.query(
            `INSERT INTO ratings (user_id, store_id, rating)
             VALUES ($1, $2, $3)
             ON CONFLICT (user_id, store_id)
             DO UPDATE SET
                rating = EXCLUDED.rating,
                updated_at = CURRENT_TIMESTAMP
             RETURNING id, user_id, store_id, rating, created_at, updated_at`,
            [req.user.id, store_id, rating]
        );

        res.status(200).json({
            message: 'Rating submitted or updated successfully',
            rating: result.rows[0]
        });

    } catch (error) {
        console.error('Submit rating error:', error.message);
        res.status(500).json({
            message: 'Internal server error'
        });
    }
};


// 4. VIEW MY RATINGS
const getMyRatings = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT
                r.id,
                r.rating,
                r.created_at,
                r.updated_at,
                s.id AS store_id,
                s.name AS store_name,
                s.address AS store_address
             FROM ratings r
             JOIN stores s ON r.store_id = s.id
             WHERE r.user_id = $1
             ORDER BY r.updated_at DESC`,
            [req.user.id]
        );

        res.status(200).json({
            totalRatings: result.rows.length,
            ratings: result.rows
        });

    } catch (error) {
        console.error('Get my ratings error:', error.message);
        res.status(500).json({
            message: 'Internal server error'
        });
    }
};


module.exports = {
    getAllStores,
    getStoreDetails,
    submitRating,
    getMyRatings
};