import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Machines() {
  const [machines, setMachines] = useState([]);

  useEffect(() => {
    axios.get('/api/machines').then((res) => setMachines(res.data)).catch(() => setMachines([]));
  }, []);

  return (
    <div>
      <h1>Machine Asset Management</h1>
      <div className="card">
        <h3>Registered machines</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Brand</th>
              <th>Status</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            {machines.map((machine) => (
              <tr key={machine.id || machine.machineCode}>
                <td>{machine.machineCode}</td>
                <td>{machine.machineName}</td>
                <td>{machine.brand}</td>
                <td>{machine.status}</td>
                <td>{machine.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
