const jwt = require('jsonwebtoken');
require('dotenv').config();

// Middleware verifikasi token
function verifyToken(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(403).json({ message: 'Token tidak ditemukan' });

  jwt.verify(token.split(' ')[1], process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Token tidak valid' });
    req.user = decoded;
    next();
  });
}

// Middleware cek hak akses admin
function isAdmin(req, res, next) {
  if (req.user.hak_akses !== 'admin') {
    return res.status(403).json({ message: 'Akses hanya untuk admin' });
  }
  next();
}

// Middleware cek hak akses user biasa
function isUser(req, res, next) {
  if (req.user.hak_akses !== 'user') {
    return res.status(403).json({ message: 'Akses hanya untuk user' });
  }
  next();
}

module.exports = { verifyToken, isAdmin, isUser };
