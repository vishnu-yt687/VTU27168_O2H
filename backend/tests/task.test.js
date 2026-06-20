const request = require('supertest');
const express = require('express');
const taskRoutes = require('../routes/taskRoutes');
const Task = require('../models/Task');

jest.mock('../models/Task');
jest.mock('../middleware/authMiddleware', () => (req, res, next) => {
  req.user = { id: 1, username: 'testuser' };
  next();
});

const app = express();
app.use(express.json());
app.use('/api/tasks', taskRoutes);

describe('Task API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should get paginated tasks', async () => {
    Task.getAll.mockResolvedValue({ tasks: [{ id: 1, title: 'Test Task' }], total: 1 });
    
    const res = await request(app).get('/api/tasks?page=1&limit=10');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('tasks');
    expect(res.body.tasks).toHaveLength(1);
    expect(res.body.total).toEqual(1);
  });

  it('should create a task', async () => {
    const newTask = { id: 1, user_id: 1, title: 'New Task', description: 'This is a test description long enough', status: 'Pending' };
    Task.create.mockResolvedValue(newTask);

    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'New Task', description: 'This is a test description long enough', status: 'Pending' });

    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('title', 'New Task');
  });

  it('should fail creating task with short description', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'New Task', description: 'Short', status: 'Pending' });

    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'Description must be at least 20 characters long');
  });
});
