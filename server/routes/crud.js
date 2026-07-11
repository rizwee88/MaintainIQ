import express from 'express';
import Machine from '../models/Machine.js';
import Issue from '../models/Issue.js';

const router = express.Router();

router.get('/machines', async (_req, res) => {
  const machines = await Machine.find({});
  res.json(machines);
});

router.post('/machines', async (req, res) => {
  const machine = await Machine.create(req.body);
  res.status(201).json(machine);
});

router.put('/machines/:id', async (req, res) => {
  const machine = await Machine.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(machine);
});

router.delete('/machines/:id', async (req, res) => {
  await Machine.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

router.get('/issues', async (_req, res) => {
  const issues = await Issue.find({});
  res.json(issues);
});

router.post('/issues', async (req, res) => {
  const issue = await Issue.create(req.body);
  res.status(201).json(issue);
});

router.put('/issues/:id', async (req, res) => {
  const issue = await Issue.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(issue);
});

router.delete('/issues/:id', async (req, res) => {
  await Issue.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
