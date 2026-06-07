const express = require('express');
const usersController = require('../controllers/users.controller');
const { verifyToken } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', verifyToken, usersController.getAll);
router.get('/:id', verifyToken, usersController.getById);
router.put('/:id', verifyToken, usersController.update);
router.delete('/:id', verifyToken, usersController.delete_);

module.exports = router;
