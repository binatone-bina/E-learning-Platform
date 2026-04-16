import React from 'react';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

const card = { background: '#fff', padding: '36px', borderRadius: '12px', maxWidth: '420px', margin: '60px auto', boxShadow: '0 2px 12px rgba(0,0,0,0.1)' };
const inp = { width: '100%', padding: '10px', border: '1px solid #cbd5e0', borderRadius: '8px', fontSize: '15px', marginBottom: '14px' };
const btn = { width: '100%', padding: '11px', background: '#2b6cb0', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 600, cursor: 'pointer' };

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      setMsg('Registered! Redirecting...');
      setTimeout(() => navigate('/login'), 1200);
    } catch {
      setMsg('Email already exists');
    }
  };

  return (
    <div style={card}>
      <h2 style={{ marginBottom: '24px', color: '#2b6cb0' }}>Create Account</h2>
      {msg && <p style={{ color: '#38a169', marginBottom: '10px' }}>{msg}</p>}
      <form onSubmit={handleSubmit}>
        <input style={inp} placeholder="Full Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        <input style={inp} placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
        <input style={inp} type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
        <select style={inp} value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
          <option value="student">Student</option>
          <option value="instructor">Instructor</option>
        </select>
        <button style={btn} type="submit">Register</button>
      </form>
      <p style={{ marginTop: '16px', textAlign: 'center' }}>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}