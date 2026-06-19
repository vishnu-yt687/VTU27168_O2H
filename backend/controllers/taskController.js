const Task = require('../models/Task');

exports.getTasks = (req, res) => {
    Task.getAll((err, tasks) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(tasks);
    });
};

exports.createTask = (req, res) => {
    const { title, description, status } = req.body;
    if (!title || !description || !status) {
        return res.status(400).json({ error: "Missing required fields" });
    }
    if (description.length < 20) {
        return res.status(400).json({ error: "Description must be at least 20 characters long" });
    }
    Task.create(title, description, status, (err, newTask) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json(newTask);
    });
};

exports.updateTaskStatus = (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) {
        return res.status(400).json({ error: "Status is required" });
    }
    Task.updateStatus(id, status, (err, changes) => {
        if (err) return res.status(500).json({ error: err.message });
        if (changes === 0) return res.status(404).json({ error: "Task not found" });
        res.json({ message: "Task updated successfully" });
    });
};

exports.deleteTask = (req, res) => {
    const { id } = req.params;
    Task.delete(id, (err, changes) => {
        if (err) return res.status(500).json({ error: err.message });
        if (changes === 0) return res.status(404).json({ error: "Task not found" });
        res.json({ message: "Task deleted successfully" });
    });
};
