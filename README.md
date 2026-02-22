# User Management API

A RESTful API for managing users with CRUD operations, MongoDB, Mongoose, and Basic Authentication.

## Project Structure

```
user-management-api/
├── controllers/
│   └── userController.js   # CRUD logic
├── models/
│   └── User.js             # Mongoose schema
├── routes/
│   └── userRoutes.js       # API routes + auth
├── .env                    # Environment variables (DO NOT commit)
├── .gitignore
├── package.json
├── server.js               # Entry point
└── README.md
```

## Setup Instructions

1. Install dependencies:
   ```
   npm install
   ```

2. Make sure MongoDB is running locally (or update MONGO_URI in .env to use MongoDB Atlas)

3. Start the server:
   ```
   npm run dev
   ```

## API Endpoints

All endpoints require Basic Auth: **username: admin**, **password: password123**

| Method | Endpoint          | Description       |
|--------|-------------------|-------------------|
| POST   | /api/users        | Create a new user |
| GET    | /api/users        | Get all users     |
| GET    | /api/users/:id    | Get user by ID    |
| PUT    | /api/users/:id    | Update a user     |
| DELETE | /api/users/:id    | Delete a user     |

## Example Request Body (POST/PUT)

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123",
  "role": "user"
}
```

## Testing with Postman

1. Open Postman
2. Go to **Authorization** tab → Select **Basic Auth**
3. Username: `admin`, Password: `password123`
4. Set the URL and method, then send!