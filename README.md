# Library Management System API

A simple RESTful API for managing a library system, built with Node.js, Express, and Sequelize.

## Prerequisites

- **Node.js**: Latest version
- **MySQL**: For the production/development database (optional if running in test mode with SQLite)
- **Docker**: (Optional) For containerized deployment

## Setup & Installation

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Configuration**:
    - The project uses a `.env` file. Ensure it is configured with your database credentials if using MySQL.
    - Default configuration is set for a local `library_db`.

## Database Setup

### Option 1: Using MySQL (Recommended for Dev/Prod)
Ensure your MySQL server is running and the credentials in `.env` are correct.
```bash
# Create database, run migrations, and seed data
npm run migrate
```
*Note: `npm run migrate` runs `sequelize db:migrate` and `seed:all`.*

### Option 2: Using SQLite (For Testing/Quick Start)
The project is configured to use SQLite for the `test` environment to avoid external dependencies.
```bash
# Setup is handled automatically or via specific test commands
```

## Running the Application

### Standard Mode (MySQL)
```bash
npm start
```
The server will start on `http://localhost:3000`.

### Test Mode (SQLite)
If you don't have MySQL set up, you can run the app using the test database (SQLite):
```bash
NODE_ENV=test npm start
```

### Docker (Bonus)
You can run the entire application in a container.
```bash
# Build the image
docker build -t library-app .

# Run the container
docker run -p 3000:3000 library-app
```

## Running Tests

Run the automated test suite (uses SQLite):
```bash
npm test
```

## API Endpoints

- **GET** `/api/books`: List all books (supports pagination `?page=1&size=10`)
- **POST** `/api/books`: Add a new book
- **POST** `/api/borrow`: Borrow a book (`{ "user_id": 1, "book_id": 1 }`)
- **POST** `/api/return`: Return a book (`{ "user_id": 1, "book_id": 1 }`)
- **GET** `/api/reports/overdue`: List overdue books