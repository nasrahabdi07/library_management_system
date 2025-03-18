'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  const Book = sequelize.define('Book', {
    title: DataTypes.STRING,
    isbn: DataTypes.STRING,
    publication_year: DataTypes.INTEGER,
    authors: DataTypes.STRING,
    image: DataTypes.STRING,
    rating: DataTypes.FLOAT,
    copies: DataTypes.INTEGER,
    isBorrowed: DataTypes.BOOLEAN,
  });

  Book.associate = function(models) {
    Book.hasMany(models.Borrowing, { foreignKey: 'book_id' });
  };

  return Book;
};
