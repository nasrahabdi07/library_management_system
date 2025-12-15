const express = require('express');
const router = express.Router();
const borrowingController = require('../controllers/borrowingController');

// Borrow a book
router.post('/borrow', borrowingController.borrowBook);

// Return a book
router.post('/return', borrowingController.returnBook);


router.get('/overdue', borrowingController.getOverdueBooks);
module.exports = router;
