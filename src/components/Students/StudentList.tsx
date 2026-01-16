import React, { useEffect, useState } from 'react';
import { studentService } from '../../services/studentService';
import { Student } from '../../types';
import StudentForm from './StudentForm';
import Loading from '../Common/Loading';
import EmptyState from '../Common/EmptyState';
import Toast from '../Common/Toast';

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{message: string; type: 'success' | 'error' | 'info'} | null>(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      setLoading(true);
      const response = await studentService.getAll();
      setStudents(response.data);
    } catch (error) {
      console.error('Error al cargar alumnos:', error);
      setToast({ message: 'Error al cargar alumnos', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Está seguro de eliminar este alumno?')) {
      try {
        await studentService.delete(id);
        setToast({ message: 'Alumno eliminado exitosamente', type: 'success' });
        loadStudents();
      } catch (error) {
        console.error('Error al eliminar alumno:', error);
        setToast({ message: 'Error al eliminar alumno', type: 'error' });
      }
    }
  };

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingStudent(null);
    setToast({ message: editingStudent ? 'Alumno actualizado exitosamente' : 'Alumno creado exitosamente', type: 'success' });
    loadStudents();
  };

  return (
    <div className="container">
      <h2>👨‍🎓 Gestión de Alumnos</h2>
      <button onClick={() => setShowForm(true)} className="btn-primary">
        ➕ Nuevo Alumno
      </button>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {showForm && (
        <StudentForm
          student={editingStudent}
          onClose={handleFormClose}
        />
      )}

      {loading ? (
        <Loading />
      ) : students.length === 0 ? (
        <EmptyState message="No hay alumnos registrados" icon="👨‍🎓" />
      ) : (
        <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Email</th>
            <th>Fecha Nacimiento</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.firstName}</td>
              <td>{student.lastName}</td>
              <td>{student.email}</td>
              <td>{student.birthDate}</td>
              <td>
                <button onClick={() => handleEdit(student)} className="btn-edit">
                  Editar
                </button>
                <button onClick={() => handleDelete(student.id!)} className="btn-delete">
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      )}
    </div>
  );
};

export default StudentList;
