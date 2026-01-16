import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import StudentList from './components/Students/StudentList';
import SubjectList from './components/Subjects/SubjectList';
import GradeList from './components/Grades/GradeList';
import './styles/globals.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/students" />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/subjects" element={<SubjectList />} />
          <Route path="/grades" element={<GradeList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
