import React, { useState, useEffect } from 'react';
import { studentService } from '../../services/studentService';
import { Student } from '../../types';

interface Props {
  student: Student | null;
  onClose: () => void;
}

const StudentForm: React.FC<Props> = ({ student, onClose }) => {
  const [formData, setFormData] = useState<Student>({
    firstName: '',
    lastName: '',
    email: '',
    birthDate: '',
  });

  useEffect(() => {
    if (student) {
      setFormData(student);
    }
  }, [student]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (student?.id) {
        await studentService.update(student.id, formData);
      } else {
        await studentService.create(formData);
      }
      onClose();
    } catch (error) {
      console.error('Error al guardar alumno:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>{student ? 'Editar Alumno' : 'Nuevo Alumno'}</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="firstName"
            placeholder="Nombre"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Apellido"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="date"
            name="birthDate"
            value={formData.birthDate}
            onChange={handleChange}
            required
          />
          <div className="form-actions">
            <button type="submit" className="btn-primary">Guardar</button>
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;
