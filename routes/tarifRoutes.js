const express = require('express');
const router = express.Router();
const {
  getAllTarif,
  getTarifById,
  createTarif,
  updateTarif,
  deleteTarif
} = require('../controllers/tarifController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');

router.get('/', verifyToken, isAdmin, getAllTarif);
router.get('/:id', verifyToken, isAdmin, getTarifById);
router.post('/', verifyToken, isAdmin, createTarif);
router.put('/:id', verifyToken, isAdmin, updateTarif);
router.delete('/:id', verifyToken, isAdmin, deleteTarif);

module.exports = router;
