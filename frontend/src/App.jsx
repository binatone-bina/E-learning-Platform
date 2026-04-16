import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import MyEnrollments from './pages/MyEnrollments';
import Assignments from './pages/Assignments';
import Quizzes from './pages/Quizzes';
import Certificates from './pages/Certificates';
import InstructorPanel from './pages/InstructorPanel';

const navStyle = {
  background: '#2b6cb0', color: '#fff', padding: '12px 24px',
  display: 'flex', gap: '20px', alignItems: 'center'
};
const linkStyle = { color: '#bee3f8', textDecoration: 'none', fontWeight: '500' };

function Nav() {
  const { user, logout } = useAuth();
  if (!user) return null;
  return (
    <nav style={navStyle}>
      <span style={{ fontWeight: 700, fontSize: '18px', marginRight: '12px' }}>🎓 ELearn</span>
      <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
      <Link to="/courses" style={linkStyle}>Courses</Link>
      <Link to="/my-enrollments" style={linkStyle}>My Courses</Link>
      <Link to="/certificates" style={linkStyle}>Certificates</Link>
      {user.role === 'instructor' && <Link to="/instructor" style={linkStyle}>Instructor Panel</Link>}
      <span style={{ marginLeft: 'auto', display: 'flex', gap: '12px', alignItems: 'center' }}>
        <span style={{ color: '#bee3f8' }}>Hi, {user.name}</span>
        <button onClick={logout} style={{ background: '#e53e3e', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer' }}>Logout</button>
      </span>
    </nav>
  );
}

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Nav />
        <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto' }}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/courses" element={<PrivateRoute><Courses /></PrivateRoute>} />
            <Route path="/courses/:id" element={<PrivateRoute><CourseDetail /></PrivateRoute>} />
            <Route path="/my-enrollments" element={<PrivateRoute><MyEnrollments /></PrivateRoute>} />
            <Route path="/assignments/:courseId" element={<PrivateRoute><Assignments /></PrivateRoute>} />
            <Route path="/quizzes/:courseId" element={<PrivateRoute><Quizzes /></PrivateRoute>} />
            <Route path="/certificates" element={<PrivateRoute><Certificates /></PrivateRoute>} />
            <Route path="/instructor" element={<PrivateRoute><InstructorPanel /></PrivateRoute>} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}