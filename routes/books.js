const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');

const { searchBooks } = require('../controllers/booksController');

router.get('/search', searchBooks);

// Create a new Book
router.post('/', booksController.createBook);

// List Books with pagination
router.get('/', booksController.listBooks);

// Update a Book
router.put('/:id', booksController.updateBook);

// Delete a Book
router.delete('/:id', booksController.deleteBook);



module.exports = router;
