import api from './api';
import { Student, ApiResponse } from '../types';

export const studentService = {
  getAll: () => api.get<Student[]>('/students?active=true'),
  getAllIncludingInactive: () => api.get<Student[]>('/students'),
  getById: (id: number) => api.get<Student>(`/students/${id}`),
  create: (student: Student) => api.post<ApiResponse>('/students', student),
  update: (id: number, student: Student) => api.put<ApiResponse>(`/students/${id}`, student),
  delete: (id: number) => api.delete<ApiResponse>(`/students/${id}`),
};
