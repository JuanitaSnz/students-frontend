import React from 'react';
import { Link } from 'react-router-dom';


const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <h1>Sistema de Gestión Académica</h1>
      <ul>
        <li><Link to="/students">Alumnos</Link></li>
        <li><Link to="/subjects">Materias</Link></li>
        <li><Link to="/grades">Notas</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
