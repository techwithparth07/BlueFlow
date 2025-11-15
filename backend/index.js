require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/projects', require('./routes/projects'));
app.use('/tasks', require('./routes/tasks'));

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Database connected');
    // For development, sync will create tables. In production use migrations.
    await sequelize.sync(); 
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  } catch (err) {
    console.error('Unable to start server:', err);
  }
}
start();
