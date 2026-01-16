export interface Student {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: string;
  active?: boolean;
}

export interface Subject {
  id?: number;
  name: string;
  code: string;
  credits: number;
  active?: boolean;
}

export interface Grade {
  id?: number;
  value: number;
  registrationDate?: string;
  studentId: number;
  studentName?: string;
  subjectId: number;
  subjectName?: string;
}

export interface ApiResponse {
  mensaje: string;
  datos?: any;
}
