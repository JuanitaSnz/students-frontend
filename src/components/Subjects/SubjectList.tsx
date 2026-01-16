import React, { useEffect, useState } from 'react';
import { subjectService } from '../../services/subjectService';
import { Subject } from '../../types';
import SubjectForm from './SubjectForm';
import Loading from '../Common/Loading';
import EmptyState from '../Common/EmptyState';
import Toast from '../Common/Toast';

const SubjectList: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{message: string; type: 'success' | 'error' | 'info'} | null>(null);

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    try {
      setLoading(true);
      const response = await subjectService.getAll();
      setSubjects(response.data);
    } catch (error) {
      console.error('Error al cargar materias:', error);
      setToast({ message: 'Error al cargar materias', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Está seguro de eliminar esta materia?')) {
      try {
        await subjectService.delete(id);
        setToast({ message: 'Materia eliminada exitosamente', type: 'success' });
        loadSubjects();
      } catch (error) {
        console.error('Error al eliminar materia:', error);
        setToast({ message: 'Error al eliminar materia', type: 'error' });
      }
    }
  };

  const handleEdit = (subject: Subject) => {
    setEditingSubject(subject);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingSubject(null);
    setToast({ message: editingSubject ? 'Materia actualizada exitosamente' : 'Materia creada exitosamente', type: 'success' });
    loadSubjects();
  };

  return (
    <div className="container">
      <h2>📚 Gestión de Materias</h2>
      <button onClick={() => setShowForm(true)} className="btn-primary">
        ➕ Nueva Materia
      </button>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {showForm && (
        <SubjectForm
          subject={editingSubject}
          onClose={handleFormClose}
        />
      )}

      {loading ? (
        <Loading />
      ) : subjects.length === 0 ? (
        <EmptyState message="No hay materias registradas" icon="📚" />
      ) : (
        <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Código</th>
            <th>Créditos</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((subject) => (
            <tr key={subject.id}>
              <td>{subject.id}</td>
              <td>{subject.name}</td>
              <td>{subject.code}</td>
              <td>{subject.credits}</td>
              <td>
                <button onClick={() => handleEdit(subject)} className="btn-edit">
                  Editar
                </button>
                <button onClick={() => handleDelete(subject.id!)} className="btn-delete">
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

export default SubjectList;
