# Book Review Platform RESTful API
# task 9
A comprehensive RESTful API for managing books and user reviews with authentication, built using Node.js, Express, and Sequelize ORM.

## Features

### Core Features
- **Book Management**: Complete CRUD operations for books
- **Review System**: Add, update, delete, and view reviews with ratings
- **User Authentication**: JWT-based authentication system
- **Average Rating**: Automatic calculation of average ratings per book
- **Pagination & Filtering**: Efficient data retrieval with pagination and filtering options

### Security Features
- JWT token-based authentication
- User ownership validation for reviews
- Protected endpoints for sensitive operations

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL (via Sequelize ORM)
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Built-in validation with Sequelize
- **Testing**: Ready for Postman and curl testing

## API Endpoints

### Authentication Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login user and get JWT token |

### Book Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/books` | Add a new book (authenticated) |
| GET | `/api/books` | Get all books (with pagination & filtering) |
| GET | `/api/books/:id` | Get a specific book by ID |
| PUT | `/api/books/:id` | Update book details (authenticated) |
| DELETE | `/api/books/:id` | Delete a book (authenticated) |

### Review Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/reviews` | Add a new review (authenticated) |
| GET | `/api/reviews` | Get all reviews (with pagination) |
| GET | `/api/books/:id/reviews` | Get reviews for a specific book |
| PUT | `/api/reviews/:id` | Update a review (own reviews only) |
| DELETE | `/api/reviews/:id` | Delete a review (own reviews only) |
| GET | `/api/books/:id/average-rating` | Get average rating for a book |

## Project Structure

```
book-review-platform/
├── config/
│   └── db.js                 # Database configuration
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── bookController.js     # Book CRUD operations
│   └── reviewController.js   # Review CRUD operations
├── middlewares/
│   ├── authMiddlewares.js   # JWT authentication middleware
│   └── upload.js             # File upload middleware
├── modules/
│   ├── book.js               # Book model
│   ├── review.js             # Review model
│   ├── user.js               # User model
│   └── index.js              # Model exports
├── routes/
│   ├── authRoutes.js         # Authentication routes
│   ├── bookRoutes.js         # Book routes
│   └── reviewRoutes.js       # Review routes
├── screenshots/              # Screenshots and documentation
├── server.js                 # Main server file
├── package.json              # Dependencies
└── README.md                 # This file
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <https://github.com/khushi0433/Book-review_platform>
cd book-review-platform
```

2. **Install dependencies**
```bash
npm install
```

4. **Set up the database**
```bash
createdb book_review_db

npm start
```

5. **Test the API**
The server will start on `http://localhost:5000`

## Testing the API

### Using Terminal (curl)

**1. Register a new user**
```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

**2. Login and get token**
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**3. Add a book (use token from login)**
```bash
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"title":"The Great Gatsby","author":"F. Scott Fitzgerald","genre":"Fiction","description":"A classic American novel","ISBN":"978-0-7432-7356-5"}'
```

**4. Add a review**
```bash
curl -X POST http://localhost:5000/api/reviews \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"bookId":1,"rating":5,"comment":"Excellent book, highly recommended!"}'
```

### Using Postman
1. Import the `BookReviewAPI.postman_collection.json` file into Postman
2. Set up environment variables for the base URL
3. Test all endpoints using the provided collection

## API Response Examples

### Successful Registration
```json
{
  "message": "User registered successfully",
  "userId": 1
}
```

### Successful Login
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Book Response
```json
{
  "id": 1,
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "genre": "Fiction",
  "description": "A classic American novel",
  "ISBN": "978-0-7432-7356-5",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Review Response
```json
{
  "id": 1,
  "bookId": 1,
  "userId": 1,
  "rating": 5,
  "comment": "Excellent book, highly recommended!",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Average Rating Response
```json
{
  "bookId": 1,
  "averageRating": 4.5,
  "totalReviews": 10
}
```

## 🔍 Error Handling

The API provides consistent error responses:

```json
{
  "message": "Book not found"
}
```

```json
{
  "message": "You can only update your own reviews"
}
```

##  Request Examples

### Book Creation
```json
{
  "title": "Book Title",
  "author": "Author Name",
  "genre": "Genre",
  "description": "Book description",
  "ISBN": "978-0-1234-5678-9"
}
```

### Review Creation
```json
{
  "bookId": 1,
  "rating": 5,
  "comment": "Your review comment here"
}
```

## Security Notes

- All review endpoints require authentication
- Users can only modify/delete their own reviews
- JWT tokens expire after 1 hour
- Passwords are hashed using bcrypt

## Future Enhancements

- [ ] Image upload for book covers
- [ ] Advanced search functionality
- [ ] User profiles
- [ ] Book recommendations
- [ ] Review likes/dislikes
- [ ] Admin panel

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
