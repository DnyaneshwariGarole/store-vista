
const pool = require('../config/db');
const bcrypt = require('bcrypt');

// ADMIN DASHBOARD STATISTICS
const getDashboardStats = async (req, res) => {
    try {

        // Count total users
        const users = await pool.query(
            "SELECT COUNT(*) FROM users WHERE role = 'USER'"
        );

        // Count total stores
        const stores = await pool.query(
            "SELECT COUNT(*) FROM stores"
        );

        // Count total ratings
        const ratings = await pool.query(
            "SELECT COUNT(*) FROM ratings"
        );

        res.status(200).json({
            message: 'Admin dashboard statistics fetched successfully',

            totalUsers: Number(users.rows[0].count),
            totalStores: Number(stores.rows[0].count),
            totalRatings: Number(ratings.rows[0].count)
        });

    } catch (error) {

        console.error('Dashboard statistics error:', error.message);

        res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// ADMIN CREATE USER
const createUser = async (req, res) => {
    try {
        const { name, email, password, address, role } = req.body;

        // Required field validation
        if (!name || !email || !password || !role) {
            return res.status(400).json({
                message: 'Name, email, password and role are required'
            });
        }

        // Name validation
        if (typeof name !== 'string' || name.trim().length < 20 || name.trim().length > 60) {
            return res.status(400).json({
                message: 'Name must contain 20 to 60 characters'
            });
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            return res.status(400).json({
                message: 'Enter a valid email address'
            });
        }

        // Password validation
        const passwordPattern = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

        if (!passwordPattern.test(password)) {
            return res.status(400).json({
                message: 'Password must be 8-16 characters with uppercase and special character'
            });
        }

        // Role validation
        if (!['ADMIN', 'USER', 'OWNER'].includes(role)) {
            return res.status(400).json({
                message: 'Invalid role'
            });
        }

        // Address validation
        if (address && address.length > 400) {
            return res.status(400).json({
                message: 'Address cannot exceed 400 characters'
            });
        }

        // Check existing email
        const existingUser = await pool.query(
            'SELECT id FROM users WHERE email = $1',
            [email.toLowerCase().trim()]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        const result = await pool.query(
            `INSERT INTO users (name, email, password, address, role)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING id, name, email, address, role`,
            [
                name.trim(),
                email.toLowerCase().trim(),
                hashedPassword,
                address ? address.trim() : null,
                role
            ]
        );

        res.status(201).json({
            message: 'User created successfully',
            user: result.rows[0]
        });

    } catch (error) {
        console.error('Create user error:', error.message);

        res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// ADMIN VIEW ALL USERS
const getAllUsers = async (req, res) => {
    try {
        const {
            search = '',
            role = '',
            sortBy = 'created_at',
            order = 'DESC',
            page = 1,
            limit = 10
        } = req.query;

        const allowedSort = ['name', 'email', 'role', 'created_at'];
        const sortColumn = allowedSort.includes(sortBy) ? sortBy : 'created_at';
        const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

        const pageNumber = Math.max(parseInt(page) || 1, 1);
        const limitNumber = Math.min(Math.max(parseInt(limit) || 10, 1), 100);
        const offset = (pageNumber - 1) * limitNumber;

        const conditions = [];
        const values = [];

        if (search.trim()) {
            values.push(`%${search.trim()}%`);
            conditions.push(`(name ILIKE $${values.length} OR email ILIKE $${values.length})`);
        }

        if (role) {
            values.push(role);
            conditions.push(`role = $${values.length}`);
        }

        const whereClause = conditions.length
            ? `WHERE ${conditions.join(' AND ')}`
            : '';

        const countResult = await pool.query(
            `SELECT COUNT(*) FROM users ${whereClause}`,
            values
        );

        const result = await pool.query(
            `SELECT id, name, email, address, role, created_at
             FROM users
             ${whereClause}
             ORDER BY ${sortColumn} ${sortOrder}
             LIMIT $${values.length + 1}
             OFFSET $${values.length + 2}`,
            [...values, limitNumber, offset]
        );

        res.status(200).json({
            totalUsers: Number(countResult.rows[0].count),
            currentPage: pageNumber,
            totalPages: Math.ceil(Number(countResult.rows[0].count) / limitNumber),
            users: result.rows
        });

    } catch (error) {
        console.error('Get users error:', error.message);
        res.status(500).json({ message: 'Internal server error' });
    }
};


// ADMIN CREATE STORE
const createStore = async (req, res) => {
    try {
        const { name, email, address, owner_id } = req.body;

        if (!name || !email || !address || !owner_id) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        if (typeof name !== 'string' || name.trim().length < 1 || name.trim().length > 100) {
            return res.status(400).json({
                message: 'Store name must contain 1 to 100 characters'
            });
        }

        if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                message: 'Enter a valid email'
            });
        }

        if (typeof address !== 'string' || address.trim().length > 400 || !address.trim()) {
            return res.status(400).json({
                message: 'Address must contain 1 to 400 characters'
            });
        }

        const owner = await pool.query(
            "SELECT id FROM users WHERE id = $1 AND role = 'OWNER'",
            [owner_id]
        );

        if (owner.rows.length === 0) {
            return res.status(400).json({
                message: 'Valid owner not found'
            });
        }

        const result = await pool.query(
            `INSERT INTO stores (name, email, address, owner_id)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [name.trim(), email.toLowerCase().trim(), address.trim(), owner_id]
        );

        res.status(201).json({
            message: 'Store created successfully',
            store: result.rows[0]
        });

    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'Store email already exists'
            });
        }

        console.error('Create store error:', error.message);
        res.status(500).json({ message: 'Internal server error' });
    }
};


// ADMIN VIEW ALL STORES
const getAllStores = async (req, res) => {
    try {
        const {
            search = '',
            sortBy = 'created_at',
            order = 'DESC',
            page = 1,
            limit = 10
        } = req.query;

        const allowedSort = ['name', 'email', 'created_at'];
        const sortColumn = allowedSort.includes(sortBy) ? sortBy : 'created_at';
        const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

        const pageNumber = Math.max(parseInt(page) || 1, 1);
        const limitNumber = Math.min(Math.max(parseInt(limit) || 10, 1), 100);
        const offset = (pageNumber - 1) * limitNumber;

        const values = [];
        let whereClause = '';

        if (search.trim()) {
            values.push(`%${search.trim()}%`);
            whereClause = `WHERE s.name ILIKE $1
                           OR s.email ILIKE $1
                           OR s.address ILIKE $1`;
        }

        const countResult = await pool.query(
            `SELECT COUNT(*) FROM stores s ${whereClause}`,
            values
        );

        const result = await pool.query(
            `SELECT s.id, s.name, s.email, s.address,
                    s.owner_id, u.name AS owner_name,
                    COALESCE(AVG(r.rating), 0) AS average_rating
             FROM stores s
             JOIN users u ON s.owner_id = u.id
             LEFT JOIN ratings r ON s.id = r.store_id
             ${whereClause}
             GROUP BY s.id, u.name
             ORDER BY s.${sortColumn} ${sortOrder}
             LIMIT $${values.length + 1}
             OFFSET $${values.length + 2}`,
            [...values, limitNumber, offset]
        );

        res.status(200).json({
            totalStores: Number(countResult.rows[0].count),
            currentPage: pageNumber,
            totalPages: Math.ceil(Number(countResult.rows[0].count) / limitNumber),
            stores: result.rows
        });

    } catch (error) {
        console.error('Get stores error:', error.message);
        res.status(500).json({ message: 'Internal server error' });
    }
};


// ADMIN VIEW INDIVIDUAL USER DETAILS
const getUserDetails = async (req, res) => {
    try {
        const { id } = req.params;

        const userResult = await pool.query(
            `SELECT id, name, email, address, role, created_at
             FROM users
             WHERE id = $1`,
            [id]
        );

        if (userResult.rows.length === 0) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        const user = userResult.rows[0];

        let storeDetails = null;

        if (user.role === 'OWNER') {
            const storeResult = await pool.query(
                `SELECT s.id, s.name, s.email, s.address,
                        COALESCE(AVG(r.rating), 0) AS average_rating,
                        COUNT(r.id) AS total_ratings
                 FROM stores s
                 LEFT JOIN ratings r ON s.id = r.store_id
                 WHERE s.owner_id = $1
                 GROUP BY s.id`,
                [id]
            );

            storeDetails = storeResult.rows;
        }

        res.status(200).json({
            message: 'User details fetched successfully',
            user,
            storeDetails
        });

    } catch (error) {
        console.error('Get user details error:', error.message);
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = {
    getDashboardStats,
    createUser,
    getAllUsers,
    createStore,
    getAllStores,
    getUserDetails
};