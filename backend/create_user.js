const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function create() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'Vishnu@7168',
      database: process.env.DB_NAME || 'project_portal'
    });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // Use INSERT IGNORE just in case the user already created 'admin'
    await connection.query(
      'INSERT IGNORE INTO users (username, password) VALUES (?, ?)',
      ['admin', hashedPassword]
    );

    await connection.end();
    console.log('User admin created successfully.');
  } catch (err) {
    console.error(err);
  }
}
create();
