const Task = require('../models/Task');

exports.getTasks = async (req, res) => {
    try {
        const { search, sort, page = 1, limit = 10 } = req.query;
        const offset = (page - 1) * limit;
        
        const data = await Task.getAll(req.user.id, search, sort, limit, offset);
        res.json({
            tasks: data.tasks,
            total: data.total,
            page: Number(page),
            totalPages: Math.ceil(data.total / limit)
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getTaskStats = async (req, res) => {
    try {
        const stats = await Task.getStats(req.user.id);
        res.json(stats);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;
        if (!title || !description || !status) {
            return res.status(400).json({ error: "Missing required fields" });
        }
        if (description.length < 20) {
            return res.status(400).json({ error: "Description must be at least 20 characters long" });
        }
        const newTask = await Task.create(req.user.id, title, description, status);
        res.status(201).json(newTask);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateTaskStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        if (!status) {
            return res.status(400).json({ error: "Status is required" });
        }
        const changes = await Task.updateStatus(id, req.user.id, status);
        if (changes === 0) return res.status(404).json({ error: "Task not found or unauthorized" });
        res.json({ message: "Task updated successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const changes = await Task.delete(id, req.user.id);
        if (changes === 0) return res.status(404).json({ error: "Task not found or unauthorized" });
        res.json({ message: "Task deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
