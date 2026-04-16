import React from 'react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => { api.get('/courses').then(r => setCourses(r.data)); }, []);

  const filtered = courses.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2 style={{ marginBottom: '16px' }}>All Courses</h2>
      <input
        placeholder="Search by title or category..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e0', borderRadius: '8px', marginBottom: '20px', fontSize: '15px' }}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px,1fr))', gap: '18px' }}>
        {filtered.map(c => (
          <div key={c.course_id} style={{ background: '#fff', borderRadius: '10px', padding: '20px', boxShadow: '0 1px 6px rgba(0,0,0,0.08)' }}>
            <div style={{ background: '#ebf8ff', color: '#2b6cb0', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600, display: 'inline-block', marginBottom: '10px' }}>{c.category}</div>
            <h3 style={{ marginBottom: '8px', fontSize: '16px' }}>{c.title}</h3>
            <p style={{ color: '#718096', fontSize: '13px', marginBottom: '12px', lineHeight: 1.5 }}>{c.description?.slice(0, 90)}...</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#38a169', fontWeight: 700 }}>₹{c.price}</span>
              <span style={{ fontSize: '12px', color: '#718096' }}>{c.enrolled_count} students</span>
            </div>
            <div style={{ fontSize: '12px', color: '#718096', marginTop: '4px' }}>By {c.instructor_name}</div>
            <Link to={`/courses/${c.course_id}`} style={{ display: 'block', marginTop: '12px', background: '#2b6cb0', color: '#fff', textAlign: 'center', padding: '8px', borderRadius: '7px', textDecoration: 'none', fontWeight: 600 }}>View Course</Link>
          </div>
        ))}
      </div>
    </div>
  );
}