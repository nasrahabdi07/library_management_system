'use strict';

const fs = require('fs');
const path = require('path');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Read data from books.json
    const booksData = JSON.parse(
      fs.readFileSync(path.join(__dirname, '../data/books.json'), 'utf8')
    );

    // Map the data to match the database structure
    const books = booksData.map(book => ({
      title: book.title,
      isbn: book.isbn,
      publication_year: book.publication_year,
      authors: book.authors,
      image: book.image_url || null, // Handle missing images
      rating: parseFloat(book.average_rating),
      copies: parseInt(book.books_count, 10),
      isBorrowed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }));

    // Insert data into the Books table
    await queryInterface.bulkInsert('Books', books, {});
  },

  down: async (queryInterface, Sequelize) => {
    // Remove all records from the Books table
    await queryInterface.bulkDelete('Books', null, {});
  }
};
