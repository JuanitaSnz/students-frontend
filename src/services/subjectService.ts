import api from './api';
import { Subject, ApiResponse } from '../types';

export const subjectService = {
  getAll: () => api.get<Subject[]>('/subjects?active=true'),
  getAllIncludingInactive: () => api.get<Subject[]>('/subjects'),
  getById: (id: number) => api.get<Subject>(`/subjects/${id}`),
  create: (subject: Subject) => api.post<ApiResponse>('/subjects', subject),
  update: (id: number, subject: Subject) => api.put<ApiResponse>(`/subjects/${id}`, subject),
  delete: (id: number) => api.delete<ApiResponse>(`/subjects/${id}`),
};
