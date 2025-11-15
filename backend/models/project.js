module.exports = (sequelize, DataTypes) => {
  const Project = sequelize.define('Project', {
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    status: { type: DataTypes.ENUM('Pending','On-Progress','Done'), defaultValue: 'Pending' },
    startDate: { type: DataTypes.DATEONLY },
    dueDate: { type: DataTypes.DATEONLY }
  }, { tableName: 'projects' });

  return Project;
};
