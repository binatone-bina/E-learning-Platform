import React from 'react';
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [enrolled, setEnrolled] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    api.get(`/courses/${id}`).then(r => setCourse(r.data));
    api.get('/enrollments/mine').then(r => {
      setEnrolled(r.data.some(e => e.course_id == id));
    });
  }, [id]);

  const enroll = async () => {
    try {
      await api.post('/enrollments', { course_id: id });
      setEnrolled(true);
      setMsg('Enrolled successfully!');
    } catch { setMsg('Already enrolled or error'); }
  };

  if (!course) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: '700px' }}>
      <h2 style={{ marginBottom: '8px' }}>{course.title}</h2>
      <div style={{ color: '#718096', marginBottom: '16px' }}>By {course.instructor_name} · {course.category} · ₹{course.price}</div>
      <p style={{ marginBottom: '20px', lineHeight: 1.6 }}>{course.description}</p>
      {msg && <p style={{ color: '#38a169', marginBottom: '12px' }}>{msg}</p>}
      {!enrolled ? (
        <button onClick={enroll} style={{ background: '#2b6cb0', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '15px' }}>Enroll Now</button>
      ) : (
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ background: '#c6f6d5', color: '#276749', padding: '8px 16px', borderRadius: '8px', fontWeight: 600 }}>✓ Enrolled</span>
          <Link to={`/assignments/${id}`} style={{ background: '#2b6cb0', color: '#fff', padding: '8px 16px', borderRadius: '8px', textDecoration: 'none', fontWeight: 600 }}>Assignments</Link>
          <Link to={`/quizzes/${id}`} style={{ background: '#805ad5', color: '#fff', padding: '8px 16px', borderRadius: '8px', textDecoration: 'none', fontWeight: 600 }}>Quizzes</Link>
        </div>
      )}
      <h3 style={{ marginTop: '28px', marginBottom: '14px' }}>Lessons ({course.lessons?.length || 0})</h3>
      {course.lessons?.map((l, i) => (
        <div key={l.lesson_id} style={{ background: '#fff', borderRadius: '8px', padding: '14px 18px', marginBottom: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.07)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ background: '#ebf8ff', color: '#2b6cb0', borderRadius: '50%', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '13px', flexShrink: 0 }}>{i+1}</span>
          <div>
            <div style={{ fontWeight: 600 }}>{l.title}</div>
            <div style={{ color: '#718096', fontSize: '13px' }}>{l.duration} min</div>
          </div>
        </div>
      ))}
    </div>
  );
}