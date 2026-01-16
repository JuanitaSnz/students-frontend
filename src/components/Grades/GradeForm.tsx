import React, { useState, useEffect } from 'react';
import { gradeService } from '../../services/gradeService';
import { studentService } from '../../services/studentService';
import { subjectService } from '../../services/subjectService';
import { Student, Subject } from '../../types';

interface Props {
  onClose: () => void;
}

const GradeForm: React.FC<Props> = ({ onClose }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [formData, setFormData] = useState({
    studentId: 0,
    subjectId: 0,
    value: 0,
  });

  useEffect(() => {
    loadStudents();
    loadSubjects();
  }, []);

  const loadStudents = async () => {
    try {
      const response = await studentService.getAllIncludingInactive();
      setStudents(response.data);
    } catch (error) {
      console.error('Error al cargar alumnos:', error);
    }
  };

  const loadSubjects = async () => {
    try {
      const response = await subjectService.getAllIncludingInactive();
      setSubjects(response.data);
    } catch (error) {
      console.error('Error al cargar materias:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await gradeService.create(formData.studentId, formData.subjectId, formData.value);
      onClose();
    } catch (error) {
      console.error('Error al registrar nota:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ 
      ...formData, 
      [name]: name === 'value' ? parseFloat(value) : parseInt(value)
    });
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Registrar Nota</h3>
        <form onSubmit={handleSubmit}>
          <select
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
            required
          >
            <option value={0}>Seleccionar alumno</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.firstName} {student.lastName}
              </option>
            ))}
          </select>

          <select
            name="subjectId"
            value={formData.subjectId}
            onChange={handleChange}
            required
          >
            <option value={0}>Seleccionar materia</option>
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="value"
            placeholder="Nota (0.0 - 5.0)"
            value={formData.value}
            onChange={handleChange}
            required
            min="0"
            max="5"
            step="0.1"
          />

          <div className="form-actions">
            <button type="submit" className="btn-primary">Registrar</button>
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GradeForm;
