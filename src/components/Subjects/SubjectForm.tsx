import React, { useState, useEffect } from 'react';
import { subjectService } from '../../services/subjectService';
import { Subject } from '../../types';

interface Props {
  subject: Subject | null;
  onClose: () => void;
}

const SubjectForm: React.FC<Props> = ({ subject, onClose }) => {
  const [formData, setFormData] = useState<Subject>({
    name: '',
    code: '',
    credits: 0,
  });

  useEffect(() => {
    if (subject) {
      setFormData(subject);
    }
  }, [subject]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (subject?.id) {
        await subjectService.update(subject.id, formData);
      } else {
        await subjectService.create(formData);
      }
      onClose();
    } catch (error) {
      console.error('Error al guardar materia:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ 
      ...formData, 
      [name]: name === 'credits' ? parseInt(value) : value 
    });
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>{subject ? 'Editar Materia' : 'Nueva Materia'}</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Nombre de la materia"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="code"
            placeholder="Código"
            value={formData.code}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="credits"
            placeholder="Créditos"
            value={formData.credits}
            onChange={handleChange}
            required
            min="1"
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

export default SubjectForm;
