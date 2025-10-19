const express = require('express');
const Member = require('../models/Member');
const router = express.Router();

// Get member data for dashboard
router.get('/:id', async (req, res) => {
  try {
    const member = await Member.findOne({ memberId: req.params.id }); // Changed to memberId
    if (!member) return res.status(404).json({ error: 'Member not found' });
    res.json(member);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Award points & update level
router.post('/points/:id', async (req, res) => {
  try {
    const member = await Member.findOne({ memberId: req.params.id });
    if (!member) return res.status(404).json({ error: 'Member not found' });
    member.points += req.body.points;
    if (member.points > 900) member.level = 'G';
    else if (member.points > 600) member.level = 'Silver';
    else if (member.points > 300) member.level = 'Bronze';
    else member.level = 'O';
    await member.save();
    res.json(member);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add fine
router.post('/fines/:id', async (req, res) => {
  try {
    const member = await Member.findOne({ memberId: req.params.id });
    if (!member) return res.status(404).json({ error: 'Member not found' });
    member.fines.push({ amount: req.body.amount, reason: req.body.reason });
    await member.save();
    res.json(member);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Log attendance (QR scan simulation)
router.post('/attendance/:id', async (req, res) => {
  try {
    const member = await Member.findOne({ memberId: req.params.id });
    if (!member) return res.status(404).json({ error: 'Member not found' });
    member.attendance.push({ eventId: req.body.eventId, date: new Date() });
    member.points += 50; // Auto-award 50 points
    if (member.points > 900) member.level = 'G';
    else if (member.points > 600) member.level = 'Silver';
    else if (member.points > 300) member.level = 'Bronze';
    else member.level = 'O';
    await member.save();
    res.json(member);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;