# MongoDB CRUD API

A RESTful Book Management API built with **Node.js, Express.js, MongoDB, and Mongoose**. This project demonstrates database integration, REST API development, CRUD operations, and schema validation.

## Features

- Create new book records.
- Retrieve all books.
- Retrieve a single book by its ID.
- Update existing book records.
- Delete book records.
- Mongoose schema validation.
- Unique ISBN constraint.
- Error handling for invalid requests and database operations.
- Automatic creation and update timestamps.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Postman

## Project Structure


mongodb-crud-api/
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── .env
│
└── src/
    ├── app.js
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── bookController.js
    ├── models/
    │   └── Book.js
    └── routes/
        └── bookRoutes.js

## Installation

### 1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL
cd mongodb-crud-api


### 2. Install dependencies


npm install


### 3. Configure environment variables

Create a .env file in the project root directory:

env
MONGO_URI=mongodb://127.0.0.1:27017/bookstore
PORT=3000


Make sure MongoDB is installed and running locally.

### 4. Start the application

Development mode:


npm run dev


Production mode:

npm start

The API will run at:

http://localhost:3000

## API Endpoints

Base URL: http://localhost:3000/api/books

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/books | Create a book |
| GET | /api/books | Retrieve all books |
| GET | /api/books/:id | Retrieve a single book |
| PUT | /api/books/:id | Update a book |
| DELETE | /api/books/:id | Delete a book |

## Book Data Structure

Example JSON request:


{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "isbn": "9780132350884",
  "publishedYear": 2008,
  "description": "A handbook of agile software craftsmanship."
}


### Schema Validation

- title: Required string.
- author: Required string.
- isbn: Required, unique string.
- publishedYear: Optional number.
- description: Optional string.

The schema also uses timestamps to automatically track document creation and updates.

## Error Handling

The API handles:
- Missing required fields.
- Duplicate ISBN values.
- Invalid book IDs.
- Books that cannot be found.
- Database and server errors.

## API Testing

The endpoints are tested using Postman to verify CRUD operations and API responses.

