
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check whether both fields are provided
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required.'
            });
        }

        // Find the user by email
        const [users] = await db.query(
            'SELECT user_id, name, email, password_hash, role FROM Users WHERE email = ?',
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            });
        }

        const user = users[0];

        // Verify the entered password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            });
        }

        // Generate a JWT token
        const token = jwt.sign(
            {
                user_id: user.user_id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        // Send safe user information and token
        res.json({
            message: 'Login successful.',
            token,
            user: {
                user_id: user.user_id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Login error:', error.message);

        res.status(500).json({
            message: 'Server error during login.'
        });
    }
};

const getMe = async (req, res) => {
    try {
        const [users] = await db.query(
            `SELECT user_id, name, email, role
             FROM users WHERE user_id = ?`,
            [req.user.user_id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                message: 'User not found.'
            });
        }

        res.json({ user: users[0] });

    } catch (error) {
        console.error('Get profile error:', error.message);
        res.status(500).json({
            message: 'Unable to fetch profile.'
        });
    }
};

module.exports = { login, getMe };
