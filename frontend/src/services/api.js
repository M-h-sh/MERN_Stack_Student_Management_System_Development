import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Students API
export const studentAPI = {
  // Get all students
  getAll: () => api.get('/students'),
  
  // Get single student
  getOne: (id) => api.get(`/students/${id}`),
  
  // Create student
  create: (studentData) => api.post('/students', studentData),
  
  // Update student
  update: (id, studentData) => api.put(`/students/${id}`, studentData),
  
  // Delete student
  delete: (id) => api.delete(`/students/${id}`),
};

export default api;