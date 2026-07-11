import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Issues() {
  const [issues, setIssues] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', priority: 'High', machine: 'SUP-EMB-001' });

  useEffect(() => {
    axios.get('/api/issues').then((res) => setIssues(res.data)).catch(() => setIssues([]));
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const response = await axios.post('/api/issues', form);
    setIssues([response.data, ...issues]);
    setForm({ title: '', description: '', priority: 'High', machine: 'SUP-EMB-001' });
  };

  return (
    <div>
      <h1>Issue Reporting</h1>
      <div className="card" style={{ marginBottom: '16px' }}>
        <h3>Report new issue</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Title</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div className="form-row">
            <label>Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          </div>
          <div className="form-row">
            <label>Priority</label>
            <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
              <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
            </select>
          </div>
          <button type="submit">Submit issue</button>
        </form>
      </div>
      <div className="card">
        <h3>Recent issues</h3>
        <table className="table">
          <thead>
            <tr><th>Title</th><th>Priority</th><th>Machine</th><th>Status</th></tr>
          </thead>
          <tbody>
            {issues.map((issue) => (
              <tr key={issue.id || issue.title}>
                <td>{issue.title}</td>
                <td>{issue.priority}</td>
                <td>{issue.machine}</td>
                <td>{issue.status || 'Reported'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
