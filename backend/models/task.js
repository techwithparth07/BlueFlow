module.exports = (sequelize, DataTypes) => {
  const Task = sequelize.define('Task', {
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    status: { type: DataTypes.ENUM('Pending','On-Progress','Done'), defaultValue: 'Pending' },
    projectId: { type: DataTypes.INTEGER, allowNull: false }
  }, { tableName: 'tasks' });

  return Task;
};
