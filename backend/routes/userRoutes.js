const express = require('express');
const router = express.Router();
const { registerUser, earnPoints, getUser } = require('../controllers/userController');

// POST /api/users/register
router.post('/register', registerUser);

// POST /api/users/earn
router.post('/earn', earnPoints);

// GET /api/users/:email
router.get('/:email', getUser);

module.exports = router;
