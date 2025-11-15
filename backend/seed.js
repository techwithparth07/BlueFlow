require('dotenv').config();
const { sequelize, Project, Task } = require('./models');

async function seed() {
  try {
    await sequelize.sync({ force: true });
    const p1 = await Project.create({
      name: 'Warm-up Assignment For Intern, Skill Assessment Project',
      description: 'Main project from screenshot',
      status: 'On-Progress',
      startDate: '2025-10-10',
      dueDate: '2025-10-15'
    });

    const p2 = await Project.create({
      name: 'Frontend Improvements',
      description: 'Enhance UI, dark mode, animations',
      status: 'Pending',
      startDate: '2025-10-11',
      dueDate: '2025-10-20'
    });

    await Task.bulkCreate([
      { title: 'Read Project Document & Understand The Objective', status: 'Done', projectId: p1.id },
      { title: 'Setup Development Env On Your Local System', status: 'Done', projectId: p1.id },
      { title: 'Backend Development', status: 'On-Progress', projectId: p1.id },
      { title: 'Frontend Development', status: 'Pending', projectId: p1.id },
      { title: 'Database Design (Use PostgreSQL)', status: 'Pending', projectId: p1.id },
      { title: 'Implement Dark Mode', status: 'Pending', projectId: p2.id }
    ]);

    console.log('Seed finished');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
seed();
