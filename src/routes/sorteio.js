const { Router } = require('express');
const controller = require('../controllers/sorteioController');

const router = Router();

// GET /api/sorteios — lista histórico
router.get('/', controller.listar);

// GET /api/sorteios/:id — busca um sorteio
router.get('/:id', controller.buscar);

// POST /api/sorteios — realiza novo sorteio
router.post('/', controller.sortear);

// DELETE /api/sorteios/:id — remove um item do histórico
router.delete('/:id', controller.remover);

// DELETE /api/sorteios — limpa todo o histórico
router.delete('/', controller.limpar);

module.exports = router;
