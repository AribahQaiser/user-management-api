const express = require('express');
const basicAuth = require('express-basic-auth');
const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require('../controllers/userController');

const router = express.Router();

// Basic Authentication Middleware
const auth = basicAuth({
  users: {
     'admin': 'password123',
  },
  unauthorizedResponse: { message: 'Unauthorized: Invalid credentials' },
});

// Apply auth to all routes
router.use(auth);

// CRUD Routes
router.post('/', createUser);        // Create user
router.get('/', getAllUsers);         // Get all users
router.get('/:id', getUserById);     // Get user by ID
router.put('/:id', updateUser);      // Update user
router.delete('/:id', deleteUser);   // Delete user

module.exports = router;