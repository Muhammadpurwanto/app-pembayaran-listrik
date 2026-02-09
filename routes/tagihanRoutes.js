const express = require('express');
const router = express.Router();
const {
  getAllTagihan,
  getTagihanById,
  createTagihan,
  updateTagihan,
  deleteTagihan
} = require('../controllers/tagihanController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');

router.get('/', verifyToken, isAdmin, getAllTagihan);
router.get('/:id', verifyToken, isAdmin, getTagihanById);
router.post('/', verifyToken, isAdmin, createTagihan);
router.put('/:id', verifyToken, isAdmin, updateTagihan);
router.delete('/:id', verifyToken, isAdmin, deleteTagihan);

module.exports = router;
