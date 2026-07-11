import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Issues() {
  const [issues, setIssues] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', priority: 'High', machine: 'SUP-EMB-001' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    axios.get('/api/issues').then((res) => setIssues(res.data)).catch(() => setIssues([]));
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (editingId) {
      const response = await axios.put(`/api/issues/${editingId}`, form);
      setIssues(issues.map((item) => (item._id === editingId ? response.data : item)));
      setEditingId(null);
    } else {
      const response = await axios.post('/api/issues', form);
      setIssues([response.data, ...issues]);
    }
    setForm({ title: '', description: '', priority: 'High', machine: 'SUP-EMB-001' });
  };

  const handleEdit = (issue) => {
    setEditingId(issue._id);
    setForm({ title: issue.title, description: issue.description, priority: issue.priority, machine: issue.machine });
  };

  const handleDelete = async (id) => {
    await axios.delete(`/api/issues/${id}`);
    setIssues(issues.filter((item) => item._id !== id));
  };

  return (
    <div>
      <h1>Issue Reporting</h1>
      <div className="card" style={{ marginBottom: '16px' }}>
        <h3>Report new issue</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-row"><label>Title</label><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
          <div className="form-row"><label>Description</label><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></div>
          <div className="form-row"><label>Priority</label><select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></div>
          <button type="submit">{editingId ? 'Update issue' : 'Submit issue'}</button>
        </form>
      </div>
      <div className="card">
        <h3>Recent issues</h3>
        <table className="table">
          <thead><tr><th>Title</th><th>Priority</th><th>Machine</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {issues.map((issue) => (
              <tr key={issue._id || issue.title}>
                <td>{issue.title}</td>
                <td>{issue.priority}</td>
                <td>{issue.machine}</td>
                <td>{issue.status || 'Reported'}</td>
                <td>
                  <button className="secondary" onClick={() => handleEdit(issue)} style={{ marginRight: '8px' }}>Edit</button>
                  <button className="secondary" onClick={() => handleDelete(issue._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
