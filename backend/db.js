const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

// Test the connection using the promise pool
(async () => {
  try {
    const [rows] = await pool.promise().query('SELECT 1 as ok'); // use pool.promise().query
    console.log('Database connected ✅');
    console.log('DB test query OK:', rows[0]);
  } catch (err) {
    console.error('❌ DB connection failed:', err.message);
    process.exit(1);
  }
})();

module.exports = pool.promise(); // exported as a PromisePool