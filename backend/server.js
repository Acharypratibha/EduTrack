
const express = require('express');
const cors = require('cors');
const db = require('./config/db');
require('dotenv').config();

const app = express();
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
// Middleware
const allowedOrigins = [
    'https://edu-track-self-phi.vercel.app',
    'http://localhost:5173'
];

app.use(cors({
    origin: allowedOrigins
}));
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Test route
app.get('/', (req, res) => {
    res.send('EduTrack Backend is running!');
});

// Health check API
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'EduTrack server is running'
    });
});

app.get('/test-db', async (req, res) => {
    try {
        const [result] = await db.query(`
    SELECT
        DATABASE() AS database_name,
        @@hostname AS hostname,
        @@port AS port
`);

        res.json({
            message: 'MySQL connected successfully!',
            result
        });

    } catch (error) {
        console.error('Database connection error:', error.message);

        res.status(500).json({
            message: 'MySQL connection failed'
        });
    }
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
    console.log(`EduTrack server running on port ${PORT}`);
});
