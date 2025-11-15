const express = require('express');
const router = express.Router();
const { Task, Project } = require('../models');

// GET tasks (optionally filter by projectId)
router.get('/', async (req, res) => {
  try {
    const where = {};
    if (req.query.projectId) where.projectId = req.query.projectId;
    const tasks = await Task.findAll({ where });
    res.json(tasks);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET single task
router.get('/:id', async (req, res) => {
  try {
    const t = await Task.findByPk(req.params.id, { include: Project });
    if (!t) return res.status(404).json({ error: 'Not found' });
    res.json(t);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// CREATE task
router.post('/', async (req, res) => {
  try {
    // ensure project exists
    const project = await Project.findByPk(req.body.projectId);
    if (!project) return res.status(400).json({ error: 'Invalid projectId' });

    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// UPDATE task
router.put('/:id', async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ error: 'Not found' });
    await task.update(req.body);
    res.json(task);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// DELETE task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ error: 'Not found' });
    await task.destroy();
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
