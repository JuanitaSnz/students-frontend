import React, { useEffect, useState } from 'react';
import { gradeService } from '../../services/gradeService';
import { studentService } from '../../services/studentService';
import { Grade, Student } from '../../types';
import GradeForm from './GradeForm';
import Loading from '../Common/Loading';
import EmptyState from '../Common/EmptyState';
import Toast from '../Common/Toast';

const GradeList: React.FC = () => {
  const [grades, setGrades] = useState<Grade[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{message: string; type: 'success' | 'error' | 'info'} | null>(null);

  useEffect(() => {
    loadStudents();
  }, []);

  useEffect(() => {
    if (selectedStudentId) {
      loadGradesByStudent(selectedStudentId);
    }
  }, [selectedStudentId]);

  const loadStudents = async () => {
    try {
      const response = await studentService.getAllIncludingInactive();
      setStudents(response.data);
    } catch (error) {
      console.error('Error al cargar alumnos:', error);
    }
  };

  const loadGradesByStudent = async (studentId: number) => {
    try {
      setLoading(true);
      const response = await gradeService.getByStudent(studentId);
      setGrades(response.data);
    } catch (error) {
      console.error('Error al cargar notas:', error);
      setToast({ message: 'Error al cargar notas', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setToast({ message: 'Nota registrada exitosamente', type: 'success' });
    if (selectedStudentId) {
      loadGradesByStudent(selectedStudentId);
    }
  };

  return (
    <div className="container">
      <h2>🎯 Gestión de Notas</h2>
      
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="controls">
        <select 
          value={selectedStudentId || ''} 
          onChange={(e) => setSelectedStudentId(Number(e.target.value))}
        >
          <option value="">Seleccionar alumno</option>
          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.firstName} {student.lastName}
            </option>
          ))}
        </select>
        
        <button 
          onClick={() => setShowForm(true)} 
          className="btn-primary"
          disabled={!selectedStudentId}
        >
          ➕ Registrar Nota
        </button>
      </div>

      {showForm && (
        <GradeForm onClose={handleFormClose} />
      )}

      {selectedStudentId && (
        loading ? (
          <Loading />
        ) : grades.length === 0 ? (
          <EmptyState message="No hay notas registradas para este alumno" icon="🎯" />
        ) : (
          <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Materia</th>
              <th>Nota</th>
              <th>Fecha Registro</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((grade) => (
              <tr key={grade.id}>
                <td>{grade.id}</td>
                <td>{grade.subjectName}</td>
                <td>{grade.value}</td>
                <td>{grade.registrationDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
        )
      )}
    </div>
  );
};

export default GradeList;
