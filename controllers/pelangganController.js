const db = require('../config/db');

// Ambil semua pelanggan
exports.getAllPelanggan = (req, res) => {
  const sql = `SELECT pelanggan.*, tarif_listrik.kdtarif FROM pelanggan
               JOIN tarif_listrik ON pelanggan.tarif_listrik_id = tarif_listrik.id`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Ambil pelanggan by ID
exports.getPelangganById = (req, res) => {
  db.query('SELECT * FROM pelanggan WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0) return res.status(404).json({ message: 'Pelanggan tidak ditemukan' });
    res.json(result[0]);
  });
};

// Tambah pelanggan baru
exports.createPelanggan = (req, res) => {
  const { tarif_listrik_id, pelanggan_id, nama_pelanggan, alamat } = req.body;
  const sql = 'INSERT INTO pelanggan (tarif_listrik_id, pelanggan_id, nama_pelanggan, alamat) VALUES (?, ?, ?, ?)';
  db.query(sql, [tarif_listrik_id, pelanggan_id, nama_pelanggan, alamat], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Pelanggan berhasil ditambahkan' });
  });
};

// Update pelanggan
exports.updatePelanggan = (req, res) => {
  const { tarif_listrik_id, pelanggan_id, nama_pelanggan, alamat } = req.body;
  const sql = `UPDATE pelanggan SET tarif_listrik_id = ?, pelanggan_id = ?, nama_pelanggan = ?, alamat = ?
               WHERE id = ?`;
  db.query(sql, [tarif_listrik_id, pelanggan_id, nama_pelanggan, alamat, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Pelanggan berhasil diupdate' });
  });
};

// Hapus pelanggan
exports.deletePelanggan = (req, res) => {
  db.query('DELETE FROM pelanggan WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Pelanggan berhasil dihapus' });
  });
};
