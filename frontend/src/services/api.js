import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginUser = async (credentials) => {
  const response = await apiClient.post('/auth/login', credentials);
  return response.data;
};

export const registerUser = async (credentials) => {
  const response = await apiClient.post('/auth/register', credentials);
  return response.data;
};

export const getTasks = async (params) => {
  const response = await apiClient.get('/tasks', { params });
  return response.data;
};

export const getTaskStats = async () => {
  const response = await apiClient.get('/tasks/stats');
  return response.data;
};

export const createTask = async (taskData) => {
  const response = await apiClient.post('/tasks', taskData);
  return response.data;
};

export const updateTaskStatus = async (id, status) => {
  const response = await apiClient.put(`/tasks/${id}`, { status });
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await apiClient.delete(`/tasks/${id}`);
  return response.data;
};
