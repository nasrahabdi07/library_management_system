'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  const Borrowing = sequelize.define('Borrowing', {
    user_id: DataTypes.INTEGER,
    book_id: DataTypes.INTEGER,
    borrow_date: DataTypes.DATE,
    due_date: DataTypes.DATE,
    return_date: DataTypes.DATE,
  });

  Borrowing.associate = function(models) {
    Borrowing.belongsTo(models.User, { foreignKey: 'user_id' });
    Borrowing.belongsTo(models.Book, { foreignKey: 'book_id' });
  };

  return Borrowing;
};
