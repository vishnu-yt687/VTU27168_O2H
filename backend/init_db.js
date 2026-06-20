const mysql = require('mysql2/promise');
require('dotenv').config();

async function init() {
  try {
    // Connect without specifying a database first
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'Vishnu@7168'
    });

    console.log('Connected to MySQL server.');

    // Create the database
    await connection.query('CREATE DATABASE IF NOT EXISTS project_portal;');
    console.log('Database created or already exists.');

    // Switch to the newly created database
    await connection.changeUser({ database: 'project_portal' });

    // Create users table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          username VARCHAR(255) NOT NULL UNIQUE,
          password VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('Users table created.');

    // Create tasks table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS tasks (
          id INT AUTO_INCREMENT PRIMARY KEY,
          user_id INT NOT NULL,
          title VARCHAR(255) NOT NULL,
          description TEXT NOT NULL,
          status VARCHAR(50) NOT NULL DEFAULT 'Pending',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    console.log('Tasks table created.');

    await connection.end();
    console.log('Database initialization complete!');
  } catch (err) {
    console.error('Error initializing database:', err);
  }
}

init();
