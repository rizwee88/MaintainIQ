import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

const overview = [
  { label: 'Total Machines', value: 24 },
  { label: 'Active Issues', value: 7 },
  { label: 'Resolved Issues', value: 41 },
  { label: 'Downtime Hours', value: 18 }
];

const machineData = [
  { name: 'Yume 12 Head', value: 12 },
  { name: 'Tajima', value: 7 },
  { name: 'Barudan', value: 5 }
];

const monthlyCost = [
  { month: 'Jan', cost: 18000 },
  { month: 'Feb', cost: 26000 },
  { month: 'Mar', cost: 22000 },
  { month: 'Apr', cost: 31000 }
];

const COLORS = ['#1f7cff', '#5ac8fa', '#34c759'];

export default function Dashboard() {
  return (
    <div>
      <h1>AI-Powered Embroidery Maintenance</h1>
      <div className="grid" style={{ marginBottom: '20px' }}>
        {overview.map((item) => (
          <div className="stat" key={item.label}>
            <div style={{ fontSize: '0.95rem', opacity: 0.7 }}>{item.label}</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700 }}>{item.value}</div>
          </div>
        ))}
      </div>
      <div className="grid">
        <div className="card">
          <h3>Maintenance Cost Trend</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyCost}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="cost" fill="#1f7cff" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3>Top Failing Machines</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={machineData} dataKey="value" nameKey="name" outerRadius={90} fill="#8884d8" label>
                {machineData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
