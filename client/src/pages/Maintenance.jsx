export default function Maintenance() {
  return (
    <div>
      <h1>Maintenance Workflow</h1>
      <div className="card">
        <h3>Assigned jobs</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Machine</th>
              <th>Issue</th>
              <th>Priority</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>SUP-EMB-001</td>
              <td>Thread Breakage</td>
              <td>High</td>
              <td>Assigned</td>
            </tr>
            <tr>
              <td>SUP-EMB-002</td>
              <td>Servo Motor Error</td>
              <td>Critical</td>
              <td>In Inspection</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
