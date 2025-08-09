const express = require('express');
const router = express.Router();
const Application = require('../models/application');
const Job = require('../models/job');

// POST /apply/:jobId
router.post('/:jobId', async (req, res) => {
  try {
    const { name, email, resumeUrl } = req.body;
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    const application = new Application({
      jobId: job._id,
      name, email, resumeUrl
    });
    await application.save();
    res.status(201).json({ message: 'Application submitted', application });
  } catch (err) {
    res.status(400).json({ error: 'Invalid data' });
  }
});


module.exports = router;
