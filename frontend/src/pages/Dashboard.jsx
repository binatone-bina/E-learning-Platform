import React from 'react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const card = { background: '#fff', borderRadius: '10px', padding: '20px', boxShadow: '0 1px 6px rgba(0,0,0,0.08)' };
const stat = { ...card, textAlign: 'center', flex: 1 };

export default function Dashboard() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [certs, setCerts] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api.get('/enrollments/mine').then(r => setEnrollments(r.data));
    api.get('/certificates/mine').then(r => setCerts(r.data));
    api.get('/courses').then(r => setCourses(r.data));
  }, []);

  const avgProgress = enrollments.length
    ? Math.round(enrollments.reduce((s, e) => s + e.progress_percent, 0) / enrollments.length)
    : 0;

  return (
    <div>
      <h2 style={{ marginBottom: '24px' }}>Welcome back, {user.name} 👋</h2>
      <div style={{ display: 'flex', gap: '16px', marginBottom: '28px' }}>
        <div style={stat}><div style={{ fontSize: '32px', fontWeight: 700, color: '#2b6cb0' }}>{enrollments.length}</div><div style={{ color: '#718096' }}>Enrolled Courses</div></div>
        <div style={stat}><div style={{ fontSize: '32px', fontWeight: 700, color: '#38a169' }}>{avgProgress}%</div><div style={{ color: '#718096' }}>Avg Progress</div></div>
        <div style={stat}><div style={{ fontSize: '32px', fontWeight: 700, color: '#d69e2e' }}>{certs.length}</div><div style={{ color: '#718096' }}>Certificates</div></div>
        <div style={stat}><div style={{ fontSize: '32px', fontWeight: 700, color: '#805ad5' }}>{courses.length}</div><div style={{ color: '#718096' }}>Total Courses</div></div>
      </div>

      <div style={{ ...card, marginBottom: '20px' }}>
        <h3 style={{ marginBottom: '14px' }}>Continue Learning</h3>
        {enrollments.length === 0 && <p style={{ color: '#718096' }}>No enrollments yet. <Link to="/courses">Browse courses</Link></p>}
        {enrollments.slice(0, 3).map(e => (
          <div key={e.enrollment_id} style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '12px', padding: '12px', background: '#f7fafc', borderRadius: '8px' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{e.title}</div>
              <div style={{ color: '#718096', fontSize: '13px' }}>{e.category}</div>
            </div>
            <div style={{ width: '120px' }}>
              <div style={{ background: '#e2e8f0', borderRadius: '99px', height: '8px' }}>
                <div style={{ background: '#2b6cb0', height: '8px', borderRadius: '99px', width: `${e.progress_percent}%` }} />
              </div>
              <div style={{ fontSize: '12px', color: '#718096', marginTop: '3px', textAlign: 'right' }}>{e.progress_percent}%</div>
            </div>
            <Link to={`/courses/${e.course_id}`} style={{ color: '#2b6cb0', fontSize: '13px', whiteSpace: 'nowrap' }}>Open →</Link>
          </div>
        ))}
      </div>
    </div>
  );
}