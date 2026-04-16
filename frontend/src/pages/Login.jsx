import React from 'react';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const card = { background: '#fff', padding: '36px', borderRadius: '12px', maxWidth: '420px', margin: '60px auto', boxShadow: '0 2px 12px rgba(0,0,0,0.1)' };
const inp = { width: '100%', padding: '10px', border: '1px solid #cbd5e0', borderRadius: '8px', fontSize: '15px', marginBottom: '14px' };
const btn = { width: '100%', padding: '11px', background: '#2b6cb0', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 600, cursor: 'pointer' };

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', form);
      login(data.user, data.token);
      navigate('/dashboard');
    } catch {
      setError('Invalid credentials');
    }
  };

  return (
    <div style={card}>
      <h2 style={{ marginBottom: '24px', color: '#2b6cb0' }}>🎓 Login to ELearn</h2>
      {error && <p style={{ color: '#e53e3e', marginBottom: '10px' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input style={inp} placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
        <input style={inp} type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
        <button style={btn} type="submit">Login</button>
      </form>
      <p style={{ marginTop: '16px', textAlign: 'center' }}>Don't have an account? <Link to="/register">Register</Link></p>
    </div>
  );
}