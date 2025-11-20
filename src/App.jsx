import React from 'react';
import './bootstrap.min.css'
import Header from './components/Header';
import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import AddStudent from './pages/AddStudent';
import StudentList from './pages/StudentList';
import AddTeacher from './pages/AddTeacher';
import TeacherList from './pages/TeacherList';
import Footer from './components/Footer';
import Editstudent from './pages/Editstudent';
import EditTeacher from './pages/EditTeacher';


function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-student" element={<AddStudent />} />
        <Route path="/students" element={<StudentList />} />
        <Route path='/editstudent/:id' element={<Editstudent/>}/>
        <Route path="/add-teacher" element={<AddTeacher />} />
        <Route path="/teachers" element={<TeacherList />} />
        <Route path="/editteacher/:id" element={<EditTeacher />} />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;
