import React from 'react';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const inp = { width: '100%', padding: '9px', border: '1px solid #cbd5e0', borderRadius: '7px', fontSize: '14px', marginBottom: '10px' };
const btn = { background: '#2b6cb0', color: '#fff', border: 'none', padding: '9px 20px', borderRadius: '7px', cursor: 'pointer', fontWeight: 600 };

export default function InstructorPanel() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', category: '', price: '' });
  const [lessonForm, setLessonForm] = useState({ course_id: '', title: '', video_url: '', duration: '' });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    api.get('/courses').then(r => setCourses(r.data.filter(c => c.instructor_id === user.user_id)));
  }, []);

  const createCourse = async (e) => {
    e.preventDefault();
    await api.post('/courses', form);
    setMsg('Course created!');
    api.get('/courses').then(r => setCourses(r.data.filter(c => c.instructor_id === user.user_id)));
    setForm({ title: '', description: '', category: '', price: '' });
  };

  const addLesson = async (e) => {
    e.preventDefault();
    await api.post('/lessons', lessonForm);
    setMsg('Lesson added!');
    setLessonForm({ course_id: '', title: '', video_url: '', duration: '' });
  };

  return (
    <div>
      <h2 style={{ marginBottom: '24px' }}>Instructor Panel</h2>
      {msg && <div style={{ background: '#c6f6d5', color: '#276749', padding: '10px 16px', borderRadius: '8px', marginBottom: '16px' }}>{msg}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}>
        <div style={{ background: '#fff', borderRadius: '10px', padding: '20px', boxShadow: '0 1px 6px rgba(0,0,0,0.08)' }}>
          <h3 style={{ marginBottom: '16px' }}>Create New Course</h3>
          <form onSubmit={createCourse}>
            <input style={inp} placeholder="Course Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
            <textarea style={{...inp, height: '80px', resize: 'vertical'}} placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
            <input style={inp} placeholder="Category (e.g. Programming)" value={form.category} onChange={e => setForm({...form, category: e.target.value})} />
            <input style={inp} type="number" placeholder="Price (₹)" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
            <button style={btn} type="submit">Create Course</button>
          </form>
        </div>

        <div style={{ background: '#fff', borderRadius: '10px', padding: '20px', boxShadow: '0 1px 6px rgba(0,0,0,0.08)' }}>
          <h3 style={{ marginBottom: '16px' }}>Add Lesson</h3>
          <form onSubmit={addLesson}>
            <select style={inp} value={lessonForm.course_id} onChange={e => setLessonForm({...lessonForm, course_id: e.target.value})} required>
              <option value="">Select Course</option>
              {courses.map(c => <option key={c.course_id} value={c.course_id}>{c.title}</option>)}
            </select>
            <input style={inp} placeholder="Lesson Title" value={lessonForm.title} onChange={e => setLessonForm({...lessonForm, title: e.target.value})} required />
            <input style={inp} placeholder="Video URL" value={lessonForm.video_url} onChange={e => setLessonForm({...lessonForm, video_url: e.target.value})} />
            <input style={inp} type="number" placeholder="Duration (minutes)" value={lessonForm.duration} onChange={e => setLessonForm({...lessonForm, duration: e.target.value})} />
            <button style={{...btn, background: '#38a169'}} type="submit">Add Lesson</button>
          </form>
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: '10px', padding: '20px', boxShadow: '0 1px 6px rgba(0,0,0,0.08)' }}>
        <h3 style={{ marginBottom: '16px' }}>Your Courses ({courses.length})</h3>
        {courses.length === 0 && <p style={{ color: '#718096' }}>No courses yet.</p>}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px,1fr))', gap: '14px' }}>
          {courses.map(c => (
            <div key={c.course_id} style={{ background: '#f7fafc', borderRadius: '8px', padding: '14px' }}>
              <div style={{ fontWeight: 600, marginBottom: '4px' }}>{c.title}</div>
              <div style={{ color: '#718096', fontSize: '13px' }}>{c.category} · ₹{c.price}</div>
              <div style={{ color: '#2b6cb0', fontSize: '13px', marginTop: '4px' }}>{c.enrolled_count} students</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}