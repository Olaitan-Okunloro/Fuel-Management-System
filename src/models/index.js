const Organization = require('./organization.model');
const User = require('./user.model');
const Department = require('./department.model');

// Organization → Departments
Organization.hasMany(Department, {
  foreignKey: 'organization_id',
});

Department.belongsTo(Organization, {
  foreignKey: 'organization_id',
});

// Organization → Users
Organization.hasMany(User, {
  foreignKey: 'organization_id',
});

User.belongsTo(Organization, {
  foreignKey: 'organization_id',
});

// Department → Users
Department.hasMany(User, {
  foreignKey: 'department_id',
});

User.belongsTo(Department, {
  foreignKey: 'department_id',
});

module.exports = {
  Organization,
  User,
  Department,
};
