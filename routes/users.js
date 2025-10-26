const express = require('express');
const router = express.Router();

// In-memory user storage (for demo purposes)
let users = [
  { id: 1, name: 'Alice Chen', email: 'alice@example.com' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com' },
  { id: 3, name: 'Charlie Wong', email: 'charlie@example.com' }
];

let nextId = 4;

/**
 * GET /users
 * Get all users
 */
router.get('/', (req, res) => {
  res.json({
    count: users.length,
    users: users
  });
});

/**
 * GET /users/:id
 * Get a specific user by ID
 */
router.get('/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({
      error: 'User not found',
      id: userId
    });
  }

  res.json(user);
});

/**
 * POST /users
 * Create a new user
 */
router.post('/', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Name and email are required'
    });
  }

  const newUser = {
    id: nextId++,
    name,
    email
  };

  users.push(newUser);

  res.status(201).json({
    message: 'User created successfully',
    user: newUser
  });
});

/**
 * PUT /users/:id
 * Update an existing user
 */
router.put('/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({
      error: 'User not found',
      id: userId
    });
  }

  const { name, email } = req.body;

  if (name) users[userIndex].name = name;
  if (email) users[userIndex].email = email;

  res.json({
    message: 'User updated successfully',
    user: users[userIndex]
  });
});

/**
 * DELETE /users/:id
 * Delete a user
 */
router.delete('/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({
      error: 'User not found',
      id: userId
    });
  }

  const deletedUser = users.splice(userIndex, 1)[0];

  res.json({
    message: 'User deleted successfully',
    user: deletedUser
  });
});

module.exports = router;
