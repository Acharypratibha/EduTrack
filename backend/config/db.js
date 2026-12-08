
const mysql = require('mysql2/promise');
const fs = require('fs');
require('dotenv').config();

let ca;

if (process.env.DB_CA_CERT_BASE64) {
    ca = Buffer.from(
        process.env.DB_CA_CERT_BASE64,
        'base64'
    ).toString('utf8');
} else if (process.env.DB_CA_CERT_PATH) {
    ca = fs.readFileSync(process.env.DB_CA_CERT_PATH, 'utf8');
}

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT || 4000),
    ssl: ca ? { ca } : undefined,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = db;
