'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
  });

  User.associate = function(models) {
    User.hasMany(models.Borrowing, { foreignKey: 'user_id' });
  };

  return User;
};
