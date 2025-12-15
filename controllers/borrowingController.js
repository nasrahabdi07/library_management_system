const { Borrowing, Book, User } = require('../models');
const { Op } = require('sequelize');

exports.borrowBook = async (req, res) => {
  try {
    const { user_id, book_id } = req.body;

    // Check if book exists
    const book = await Book.findByPk(book_id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    // specific check for copies
    const activeBorrowingsCount = await Borrowing.count({
      where: {
        book_id: book.id,
        return_date: null
      }
    });

    if (activeBorrowingsCount >= book.copies) {
      return res.status(400).json({ error: 'Book unavailable (all copies borrowed)' });
    }

    // Set due date (14 days from today clearly)
    const borrowDate = new Date();
    const due_date = new Date();
    due_date.setDate(borrowDate.getDate() + 14);

    // Update isBorrowed flag only if we reached the limit (semantic change: isBorrowed = out of stock)
    if (activeBorrowingsCount + 1 >= book.copies) {
      await book.update({ isBorrowed: true });
    }

    // Create borrowing record
    const borrowing = await Borrowing.create({
      user_id,
      book_id,
      borrow_date: borrowDate,
      due_date: due_date,
      return_date: null
    });

    res.status(200).json({ message: "Book borrowed successfully", borrowing });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const { user_id, book_id } = req.body;

    const borrowing = await Borrowing.findOne({
      where: {
        user_id,
        book_id,
        return_date: null
      }
    });

    if (!borrowing) {
      return res.status(400).json({ error: 'No active borrowing record found for this user/book.' });
    }

    // Update borrowing record to mark as returned
    borrowing.return_date = new Date();
    await borrowing.save();

    // Mark book as available
    const book = await Book.findByPk(book_id);
    await book.update({ isBorrowed: false });

    // Check for late returns
    const today = new Date();
    let message = "Book returned successfully.";
    if (today > borrowing.due_date) {
      message += " (Returned late!)";
    }

    res.status(200).json({ message });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getOverdueBooks = async (req, res) => {
  try {
    const today = new Date();

    // Find overdue books where return_date is still NULL & due_date is past today
    const overdueBooks = await Borrowing.findAll({
      where: {
        return_date: null,
        due_date: { [Op.lt]: today }  // Op.lt means "less than" today
      },
      include: [
        { model: Book, attributes: ['title', 'authors', 'isbn'] },
        { model: User, attributes: ['name', 'email'] }
      ]
    });

    res.status(200).json({ overdueBooks });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
