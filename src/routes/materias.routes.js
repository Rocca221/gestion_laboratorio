const express = require('express');
const materiasController = require('../controllers/materias.controller');
const { verifyToken } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', materiasController.getAll);
router.get('/:id', materiasController.getById);
router.post('/', verifyToken, materiasController.create);
router.put('/:id', verifyToken, materiasController.update);
router.delete('/:id', verifyToken, materiasController.delete_);

module.exports = router;
