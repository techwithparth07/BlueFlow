const express = require('express');
const router = express.Router();
const { Project, Task } = require('../models');

// GET all projects with task count
router.get('/', async (req, res) => {
  try {
    const projects = await Project.findAll({
      include: [{ model: Task, attributes: ['id','status'] }]
    });
    res.json(projects);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET single project
router.get('/:id', async (req, res) => {
  try {
    const p = await Project.findByPk(req.params.id, { include: Task });
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json(p);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// CREATE project
router.post('/', async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// UPDATE project
router.put('/:id', async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) return res.status(404).json({ error: 'Not found' });
    await project.update(req.body);
    res.json(project);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// DELETE project
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) return res.status(404).json({ error: 'Not found' });
    await project.destroy();
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
