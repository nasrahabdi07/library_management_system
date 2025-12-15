const { Book, Borrowing } = require('../models');
const { Op } = require('sequelize');

exports.createBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.listBooks = async (req, res) => {
  try {
    let { page, size } = req.query;

    page = page ? parseInt(page) : 1;
    size = size ? parseInt(size) : 10;

    const books = await Book.findAndCountAll({
      limit: size,
      offset: (page - 1) * size,
    });

    res.status(200).json({
      totalItems: books.count,
      totalPages: Math.ceil(books.count / size),
      currentPage: page,
      books: books.rows,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });

    await book.update(req.body);
    res.status(200).json(book);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });

    const borrowed = await Borrowing.findOne({ where: { book_id: book.id, return_date: null } });
    if (borrowed) {
      return res.status(400).json({ error: 'Cannot delete book. It is currently borrowed.' });
    }

    await book.destroy();
    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.searchBooks = async (req, res) => {
  try {
      const { query } = req.query; // Get search term from query params

      if (!query) {
          return res.status(400).json({ error: "Search query is required" });
      }

      const books = await Book.findAll({
          where: {
              [Op.or]: [
                  { title: { [Op.like]: `%${query}%` } },
                  { authors: { [Op.like]: `%${query}%` } },
                  { isbn: { [Op.like]: `%${query}%` } }
              ]
          }
      });

      res.json({ books });
  } catch (error) {
      res.status(500).json({ error: error.message });
  }
};