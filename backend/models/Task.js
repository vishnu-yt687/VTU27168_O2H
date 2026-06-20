const db = require('../config/db');

class Task {
  static async getAll(userId, search, sort, limit, offset) {
    let query = 'SELECT * FROM tasks WHERE user_id = ?';
    const params = [userId];

    if (search) {
      query += ' AND (title LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    if (sort === 'oldest') {
      query += ' ORDER BY created_at ASC';
    } else {
      query += ' ORDER BY created_at DESC';
    }

    if (limit) {
      query += ' LIMIT ? OFFSET ?';
      // MySQL limit requires numbers, let's make sure they are integers
      params.push(parseInt(limit), parseInt(offset));
    }

    const [rows] = await db.query(query, params);
    
    let countQuery = 'SELECT COUNT(*) as total FROM tasks WHERE user_id = ?';
    const countParams = [userId];
    if (search) {
      countQuery += ' AND (title LIKE ? OR description LIKE ?)';
      countParams.push(`%${search}%`, `%${search}%`);
    }
    const [countRows] = await db.query(countQuery, countParams);

    return { tasks: rows, total: countRows[0].total };
  }

  static async getStats(userId) {
    const [rows] = await db.query(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) as completed
      FROM tasks WHERE user_id = ?
    `, [userId]);
    
    return {
      total: rows[0].total || 0,
      pending: rows[0].pending || 0,
      completed: rows[0].completed || 0
    };
  }

  static async create(userId, title, description, status) {
    const [result] = await db.query(
      'INSERT INTO tasks (user_id, title, description, status) VALUES (?, ?, ?, ?)',
      [userId, title, description, status]
    );
    return { id: result.insertId, user_id: userId, title, description, status };
  }

  static async updateStatus(id, userId, status) {
    const [result] = await db.query(
      'UPDATE tasks SET status = ? WHERE id = ? AND user_id = ?',
      [status, id, userId]
    );
    return result.affectedRows;
  }

  static async delete(id, userId) {
    const [result] = await db.query(
      'DELETE FROM tasks WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    return result.affectedRows;
  }
}

module.exports = Task;
