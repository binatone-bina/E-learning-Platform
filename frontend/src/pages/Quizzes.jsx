import React from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';

export default function Quizzes() {
  const { courseId } = useParams();
  const [quizzes, setQuizzes] = useState([]);
  const [results, setResults] = useState({});
  const [scores, setScores] = useState({});

  useEffect(() => { api.get(`/quizzes/course/${courseId}`).then(r => setQuizzes(r.data)); }, [courseId]);

  const submit = async (quizId) => {
    const score = scores[quizId];
    if (!score) return;
    await api.post('/quiz-results', { quiz_id: quizId, score });
    setResults(prev => ({...prev, [quizId]: score}));
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Quizzes</h2>
      {quizzes.length === 0 && <p style={{ color: '#718096' }}>No quizzes for this course.</p>}
      {quizzes.map(q => (
        <div key={q.quiz_id} style={{ background: '#fff', borderRadius: '10px', padding: '20px', marginBottom: '14px', boxShadow: '0 1px 6px rgba(0,0,0,0.08)' }}>
          <h3>Quiz #{q.quiz_id}</h3>
          <div style={{ color: '#718096', fontSize: '13px', marginTop: '4px' }}>Total Marks: {q.total_marks}</div>
          {results[q.quiz_id] ? (
            <div style={{ marginTop: '12px', color: '#38a169', fontWeight: 600 }}>
              Score: {results[q.quiz_id]}/{q.total_marks} ({Math.round((results[q.quiz_id]/q.total_marks)*100)}%)
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '10px', marginTop: '12px', alignItems: 'center' }}>
              <input type="number" placeholder={`Score (0-${q.total_marks})`} max={q.total_marks} min={0}
                value={scores[q.quiz_id] || ''}
                onChange={e => setScores(prev => ({...prev, [q.quiz_id]: e.target.value}))}
                style={{ padding: '8px', border: '1px solid #cbd5e0', borderRadius: '7px', width: '160px' }} />
              <button onClick={() => submit(q.quiz_id)}
                style={{ background: '#805ad5', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '7px', cursor: 'pointer', fontWeight: 600 }}>
                Submit
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}