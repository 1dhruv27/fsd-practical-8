const express = require('express');
const { body } = require('express-validator');
const { register, login } = require('../controllers/authController');
const validateInputs = require('../middleware/validateMiddleware');
const router = express.Router();

router.post('/register', [
    body('name', 'Name is required').not().isEmpty(),
    body('email', 'Please include a valid email').isEmail(),
    body('password', 'Password must be 6 or more characters').isLength({ min: 6 })
], validateInputs, register);

router.post('/login', [
    body('email', 'Please include a valid email').isEmail(),
    body('password', 'Password is required').exists()
], validateInputs, login);

module.exports = router;