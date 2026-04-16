import React from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';

export default function Assignments() {
  const { courseId } = useParams();
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState({});
  const [scores, setScores] = useState({});

  useEffect(() => { api.get(`/assignments/course/${courseId}`).then(r => setAssignments(r.data)); }, [courseId]);

  const submit = async (assignmentId) => {
    const marks = scores[assignmentId];
    if (!marks) return;
    await api.post('/submissions', { assignment_id: assignmentId, marks_obtained: marks });
    setSubmissions(prev => ({ ...prev, [assignmentId]: true }));
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Assignments</h2>
      {assignments.length === 0 && <p style={{ color: '#718096' }}>No assignments for this course.</p>}
      {assignments.map(a => (
        <div key={a.assignment_id} style={{ background: '#fff', borderRadius: '10px', padding: '20px', marginBottom: '14px', boxShadow: '0 1px 6px rgba(0,0,0,0.08)' }}>
          <h3>{a.title}</h3>
          <div style={{ color: '#718096', fontSize: '13px', marginTop: '4px' }}>Max Marks: {a.max_marks} · Due: {a.due_date?.slice(0,10)}</div>
          {submissions[a.assignment_id] ? (
            <div style={{ marginTop: '12px', color: '#38a169', fontWeight: 600 }}>✓ Submitted</div>
          ) : (
            <div style={{ display: 'flex', gap: '10px', marginTop: '12px', alignItems: 'center' }}>
              <input type="number" placeholder={`Score (0-${a.max_marks})`} max={a.max_marks} min={0}
                value={scores[a.assignment_id] || ''}
                onChange={e => setScores(prev => ({...prev, [a.assignment_id]: e.target.value}))}
                style={{ padding: '8px', border: '1px solid #cbd5e0', borderRadius: '7px', width: '160px' }} />
              <button onClick={() => submit(a.assignment_id)}
                style={{ background: '#2b6cb0', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '7px', cursor: 'pointer', fontWeight: 600 }}>
                Submit
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}