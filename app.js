const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Import routes
const booksRoutes = require('./routes/books');
const borrowingsRoutes = require('./routes/borrowings');

app.use('/api/books', booksRoutes);
app.use('/api', borrowingsRoutes);

app.get('/', (req, res) => {
  res.send('Library Management API is running');
});

module.exports = app; // ✅ Keep exporting app (server will run it)
