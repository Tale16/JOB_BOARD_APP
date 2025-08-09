const express = require('express');
const router = express.Router();
const Job = require('../models/job');

// GET /jobs
router.get('/', async (req, res) => {
  try {
    const { q, location } = req.query;
    const filter = {};
    if (q) filter.$or = [
      { title: new RegExp(q, 'i') },
      { company: new RegExp(q, 'i') },
      { description: new RegExp(q, 'i') }
    ];
    if (location) filter.location = new RegExp(location, 'i');
    const jobs = await Job.find(filter).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /jobs - admin-only (simple admin secret check)
router.post('/', async (req, res) => {
  try {
    const adminSecret = req.header('x-admin-secret') || process.env.ADMIN_SECRET;
    if (!adminSecret || adminSecret !== process.env.ADMIN_SECRET) {
      return res.status(401).json({ error: 'Unauthorized: admin-only' });
    }
    const job = new Job(req.body);
    await job.save();
    res.status(201).json(job);
  } catch (err) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

// PUT /jobs/:id
router.put('/:id', async (req, res) => {
  try {
    const adminSecret = req.header('x-admin-secret') || process.env.ADMIN_SECRET;
    if (!adminSecret || adminSecret !== process.env.ADMIN_SECRET) {
      return res.status(401).json({ error: 'Unauthorized: admin-only' });
    }
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

// DELETE /jobs/:id
router.delete('/:id', async (req, res) => {
  try {
    const adminSecret = req.header('x-admin-secret') || process.env.ADMIN_SECRET;
    if (!adminSecret || adminSecret !== process.env.ADMIN_SECRET) {
      return res.status(401).json({ error: 'Unauthorized: admin-only' });
    }
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
