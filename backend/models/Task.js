const db = require('../config/db');

class Task {
    static getAll(callback) {
        db.all("SELECT * FROM tasks ORDER BY created_at DESC", [], (err, rows) => {
            callback(err, rows);
        });
    }

    static create(title, description, status, callback) {
        db.run(
            "INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)",
            [title, description, status],
            function(err) {
                // this.lastID contains the ID of the newly inserted row
                callback(err, { id: this.lastID, title, description, status });
            }
        );
    }

    static updateStatus(id, status, callback) {
        db.run(
            "UPDATE tasks SET status = ? WHERE id = ?",
            [status, id],
            function(err) {
                // this.changes contains the number of rows affected
                callback(err, this.changes);
            }
        );
    }

    static delete(id, callback) {
        db.run(
            "DELETE FROM tasks WHERE id = ?",
            [id],
            function(err) {
                callback(err, this.changes);
            }
        );
    }
}

module.exports = Task;
