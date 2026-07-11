import { useState } from 'react';
import { signUp, signIn } from '../firebase';

export default function Auth({ onAuthSuccess }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', username: '' });
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (mode === 'signup') {
        await signUp(form.email, form.password, form.username);
      } else {
        await signIn(form.email, form.password);
      }
      setMessage('Authentication successful');
      onAuthSuccess?.();
    } catch (error) {
      setMessage(error.message || 'Authentication failed');
    }
  };

  return (
    <div className="card" style={{ maxWidth: 420, margin: '0 auto' }}>
      <h2>{mode === 'signup' ? 'Create account' : 'Sign in'}</h2>
      <form onSubmit={handleSubmit}>
        {mode === 'signup' && (
          <div className="form-row">
            <label>Username</label>
            <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
          </div>
        )}
        <div className="form-row">
          <label>Email</label>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        </div>
        <div className="form-row">
          <label>Password</label>
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        </div>
        <button type="submit">{mode === 'signup' ? 'Register' : 'Login'}</button>
      </form>
      <p style={{ marginTop: 12 }}>
        <button className="secondary" onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}>
          Switch to {mode === 'signup' ? 'login' : 'signup'}
        </button>
      </p>
      {message && <p>{message}</p>}
    </div>
  );
}
