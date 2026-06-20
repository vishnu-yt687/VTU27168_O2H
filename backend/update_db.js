const mysql = require('mysql2/promise');
require('dotenv').config();

async function updateDb() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'Vishnu@7168',
      database: process.env.DB_NAME || 'project_portal'
    });

    // Add email column if it doesn't exist
    // We add it as a nullable string initially to not break existing rows (like 'admin')
    // We can make it UNIQUE if needed, but we'll handle validation in the backend.
    await connection.query(`
      ALTER TABLE users
      ADD COLUMN email VARCHAR(255) NULL
    `);

    console.log('Successfully added email column to users table.');
    await connection.end();
  } catch (err) {
    if (err.code === 'ER_DUP_FIELDNAME') {
      console.log('Email column already exists.');
    } else {
      console.error('Error updating database:', err);
    }
  }
}

updateDb();
