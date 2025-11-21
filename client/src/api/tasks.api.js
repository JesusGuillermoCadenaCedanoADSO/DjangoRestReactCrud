import api from '../api';

// Usar la instancia global `api` que ya contiene `API_BASE_URL`
// Las rutas del backend registran el router en `/api/v1/tasks/`
export const getAllTasks = () => api.get('tasks/');
export const getTask = (id) => api.get(`tasks/${id}/`);
export const createTask = (task) => api.post('tasks/', task);
export const deleteTask = (id) => api.delete(`tasks/${id}/`);
export const updateTask = (id, task) => api.put(`tasks/${id}/`, task);

