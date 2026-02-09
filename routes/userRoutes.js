const express = require('express');
const router = express.Router();
const { getPelangganByKode, getTagihanByKode } = require('../controllers/userController');
const { verifyToken, isUser } = require('../middlewares/authMiddleware');

router.get('/pelanggan/:kode', verifyToken, isUser, getPelangganByKode);
router.get('/tagihan/:kode', verifyToken, isUser, getTagihanByKode);

module.exports = router;
