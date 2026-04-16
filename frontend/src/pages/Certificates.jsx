import React from 'react';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';

export default function Certificates() {
  const { user } = useAuth();
  const [certs, setCerts] = useState([]);

  useEffect(() => { api.get('/certificates/mine').then(r => setCerts(r.data)); }, []);

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>My Certificates</h2>
      {certs.length === 0 && <p style={{ color: '#718096' }}>Complete a course to earn your certificate!</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px,1fr))', gap: '18px' }}>
        {certs.map(c => (
          <div key={c.cert_id} style={{ background: 'linear-gradient(135deg, #1a365d, #2b6cb0)', borderRadius: '12px', padding: '28px', color: '#fff', textAlign: 'center' }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>🏆</div>
            <div style={{ fontSize: '13px', opacity: 0.8, marginBottom: '6px' }}>Certificate of Completion</div>
            <div style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>{c.course_title}</div>
            <div style={{ opacity: 0.8, fontSize: '13px' }}>Awarded to {user.name}</div>
            <div style={{ opacity: 0.6, fontSize: '12px', marginTop: '8px' }}>Issued: {c.issue_date?.slice(0,10)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}