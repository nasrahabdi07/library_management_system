const request = require('supertest');
const app = require('../app');

let server;

beforeAll((done) => {
  server = app.listen(4000, () => {
    console.log('Test server running on port 4000');
    done();
  });
});

afterAll((done) => {
  server.close(() => {
    console.log('Test server closed');
    done();
  });
});

describe('Books API Tests', () => {
  test('Create a new book', async () => {
    const response = await request(server) // ✅ Use server
      .post('/api/books')
      .send({
        title: 'The Alchemist',
        isbn: '9780061122415',
        publication_year: 1988,
        authors: 'Paulo Coelho',
        rating: 4.7,
        copies: 5,
        isBorrowed: false
      });

    expect(response.statusCode).toBeGreaterThanOrEqual(200); 
    expect(response.body).toHaveProperty('title', 'The Alchemist');
  });

  test('Get list of books', async () => {
    const response = await request(server).get('/api/books'); 
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('books');
    expect(Array.isArray(response.body.books)).toBe(true);
  });

  test('Borrow a book', async () => {
    const response = await request(server) // ✅ Use correct route
      .post('/api/borrow')
      .send({ user_id: 1, book_id: 1 });

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('message', 'Book borrowed successfully');
  });

  test('Return a book', async () => {
    const response = await request(server) // ✅ Use correct route
      .post('/api/return')
      .send({ user_id: 1, book_id: 1 });

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('message', 'Book returned successfully.');
  });
});
