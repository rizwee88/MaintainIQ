import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { connectDb } from './db.js';
import crudRoutes from './routes/crud.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

connectDb().catch((err) => console.error('MongoDB connection error', err));

const machines = [
  {
    machineName: 'Yume 12 Head',
    machineCode: 'SUP-EMB-001',
    brand: 'Yume',
    heads: 12,
    serialNumber: 'YM123456',
    installationDate: '2025-01-10',
    location: 'D/75-C Industrial Area Karachi',
    status: 'Running'
  },
  {
    machineName: 'Tajima TME-SC',
    machineCode: 'SUP-EMB-002',
    brand: 'Tajima',
    heads: 6,
    serialNumber: 'TJ654321',
    installationDate: '2024-08-12',
    location: 'B/12-Factory Lane Lahore',
    status: 'Under Maintenance'
  }
];

const issues = [
  { id: 1, title: 'Thread Breakage', priority: 'High', machine: 'SUP-EMB-001', status: 'Reported' },
  { id: 2, title: 'Servo Motor Error', priority: 'Critical', machine: 'SUP-EMB-002', status: 'Assigned' }
];

app.use('/api', crudRoutes);

app.get('/api/machines', (_req, res) => res.json(machines));
app.post('/api/machines', (req, res) => {
  const machine = { ...req.body, machineCode: req.body.machineCode || 'SUP-EMB-999' };
  machines.push(machine);
  res.status(201).json(machine);
});

app.get('/api/issues', (_req, res) => res.json(issues));
app.post('/api/issues', (req, res) => {
  const issue = { id: Date.now(), ...req.body, status: 'Reported' };
  issues.push(issue);
  res.status(201).json(issue);
});

app.post('/api/ai/diagnose', (req, res) => {
  const { complaint = '' } = req.body;
  const title = complaint.includes('thread') ? 'Frequent Thread Breakage on Head 4' : 'Machine Diagnostics Report';
  res.json({
    title,
    category: 'Thread Handling Issue',
    priority: 'High',
    possibleCauses: ['Incorrect Thread Tension', 'Damaged Needle', 'Worn Thread Guide'],
    checks: ['Inspect Needle', 'Check Thread Path', 'Verify Tension'],
    recommendations: ['Replace Damaged Needle', 'Lubricate Guide', 'Perform Calibration']
  });
});

app.get('/api/maintenance', (_req, res) => {
  res.json([
    { machine: 'SUP-EMB-001', issue: 'Thread Breakage', priority: 'High', status: 'Assigned' },
    { machine: 'SUP-EMB-002', issue: 'Servo Motor Error', priority: 'Critical', status: 'In Inspection' }
  ]);
});

app.get('/api/reports/cost', (_req, res) => res.json({ monthly: 84000, partsCost: 22000, downtimeCost: 120000 }));
app.get('/api/reports/downtime', (_req, res) => res.json({ hours: 18 }));
app.get('/api/reports/performance', (_req, res) => res.json({ score: 92 }));

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'client', 'dist', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
