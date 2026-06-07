const express = require('express');
const authController = require('../controllers/auth.controller');
const { authLimiter } = require('../config/rateLimit');

const router = express.Router();

router.post('/register', authLimiter, authController.register);
router.post('/login', authLimiter, authController.login);

module.exports = router;
