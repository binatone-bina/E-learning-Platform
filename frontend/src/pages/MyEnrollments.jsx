import React from 'react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function MyEnrollments() {
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => { api.get('/enrollments/mine').then(r => setEnrollments(r.data)); }, []);

  const updateProgress = async (enrollmentId, val) => {
    await api.put(`/enrollments/${enrollmentId}/progress`, { progress_percent: val });
    setEnrollments(prev => prev.map(e => e.enrollment_id === enrollmentId ? {...e, progress_percent: val} : e));
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>My Enrollments</h2>
      {enrollments.map(e => (
        <div key={e.enrollment_id} style={{ background: '#fff', borderRadius: '10px', padding: '20px', marginBottom: '14px', boxShadow: '0 1px 6px rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <h3 style={{ marginBottom: '4px' }}>{e.title}</h3>
              <div style={{ color: '#718096', fontSize: '13px' }}>By {e.instructor_name} · Enrolled {e.enroll_date?.slice(0,10)}</div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Link to={`/assignments/${e.course_id}`} style={{ background: '#ebf8ff', color: '#2b6cb0', padding: '6px 12px', borderRadius: '6px', textDecoration: 'none', fontSize: '13px' }}>Assignments</Link>
              <Link to={`/quizzes/${e.course_id}`} style={{ background: '#faf5ff', color: '#805ad5', padding: '6px 12px', borderRadius: '6px', textDecoration: 'none', fontSize: '13px' }}>Quizzes</Link>
            </div>
          </div>
          <div style={{ marginTop: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '13px' }}>
              <span>Progress</span><span style={{ fontWeight: 600 }}>{e.progress_percent}%</span>
            </div>
            <input type="range" min="0" max="100" value={e.progress_percent}
              onChange={ev => updateProgress(e.enrollment_id, +ev.target.value)}
              style={{ width: '100%' }} />
            {e.progress_percent >= 100 && (
              <div style={{ marginTop: '8px', color: '#38a169', fontWeight: 600 }}>🏆 Certificate earned! <Link to="/certificates">View</Link></div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}