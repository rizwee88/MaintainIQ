import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Machines() {
  const [machines, setMachines] = useState([]);
  const [form, setForm] = useState({ machineName: '', machineCode: '', brand: '', status: 'Running', location: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    axios.get('/api/machines').then((res) => setMachines(res.data)).catch(() => setMachines([]));
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (editingId) {
      const response = await axios.put(`/api/machines/${editingId}`, form);
      setMachines(machines.map((item) => (item._id === editingId ? response.data : item)));
      setEditingId(null);
    } else {
      const response = await axios.post('/api/machines', form);
      setMachines([...machines, response.data]);
    }
    setForm({ machineName: '', machineCode: '', brand: '', status: 'Running', location: '' });
  };

  const handleEdit = (machine) => {
    setEditingId(machine._id);
    setForm({ machineName: machine.machineName, machineCode: machine.machineCode, brand: machine.brand, status: machine.status, location: machine.location });
  };

  const handleDelete = async (id) => {
    await axios.delete(`/api/machines/${id}`);
    setMachines(machines.filter((item) => item._id !== id));
  };

  return (
    <div>
      <h1>Machine Asset Management</h1>
      <div className="card" style={{ marginBottom: '16px' }}>
        <h3>Add machine</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-row"><input placeholder="Machine name" value={form.machineName} onChange={(e) => setForm({ ...form, machineName: e.target.value })} required /></div>
          <div className="form-row"><input placeholder="Machine code" value={form.machineCode} onChange={(e) => setForm({ ...form, machineCode: e.target.value })} required /></div>
          <div className="form-row"><input placeholder="Brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} required /></div>
          <div className="form-row"><input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required /></div>
          <button type="submit">{editingId ? 'Update' : 'Save'}</button>
        </form>
      </div>
      <div className="card">
        <h3>Registered machines</h3>
        <table className="table">
          <thead><tr><th>Code</th><th>Name</th><th>Brand</th><th>Status</th><th>Location</th><th>Action</th></tr></thead>
          <tbody>
            {machines.map((machine) => (
              <tr key={machine._id || machine.machineCode}>
                <td>{machine.machineCode}</td>
                <td>{machine.machineName}</td>
                <td>{machine.brand}</td>
                <td>{machine.status}</td>
                <td>{machine.location}</td>
                <td>
                  <button className="secondary" onClick={() => handleEdit(machine)} style={{ marginRight: '8px' }}>Edit</button>
                  <button className="secondary" onClick={() => handleDelete(machine._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
