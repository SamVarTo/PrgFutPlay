const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/reservas.controller');

router.get('/', ctrl.getAll);             // GET    /api/reservas
router.post('/crear', ctrl.create);       // POST   /api/reservas/crear
router.put('/:id', ctrl.update);          // PUT    /api/reservas/1
router.delete('/:id', ctrl.remove);       // DELETE /api/reservas/1

module.exports = router;