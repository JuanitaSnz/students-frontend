import api from './api';
import { Grade } from '../types';

export const gradeService = {
  create: (studentId: number, subjectId: number, value: number) => 
    api.post<Grade>(`/grades?studentId=${studentId}&subjectId=${subjectId}&value=${value}`),
  getByStudent: (studentId: number) => api.get<Grade[]>(`/grades/student/${studentId}`),
  getByStudentAndSubject: (studentId: number, subjectId: number) => 
    api.get<Grade[]>(`/grades/student/${studentId}/subject/${subjectId}`),
};
