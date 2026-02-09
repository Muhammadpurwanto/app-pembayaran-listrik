const db = require('../config/db');

// Ambil semua tagihan (join pelanggan)
exports.getAllTagihan = (req, res) => {
  const sql = `SELECT tagihan.*, pelanggan.pelanggan_id, pelanggan.nama_pelanggan 
               FROM tagihan 
               JOIN pelanggan ON tagihan.pelanggan_id = pelanggan.id`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Ambil tagihan berdasarkan ID
exports.getTagihanById = (req, res) => {
  db.query('SELECT * FROM tagihan WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0) return res.status(404).json({ message: 'Tagihan tidak ditemukan' });
    res.json(result[0]);
  });
};

// Tambah tagihan
exports.createTagihan = (req, res) => {
  const { pelanggan_id, tahun_tagihan, bulan_tagihan, pemakaian } = req.body;
  const sql = 'INSERT INTO tagihan (pelanggan_id, tahun_tagihan, bulan_tagihan, pemakaian) VALUES (?, ?, ?, ?)';
  db.query(sql, [pelanggan_id, tahun_tagihan, bulan_tagihan, pemakaian], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Tagihan berhasil ditambahkan' });
  });
};

// Update tagihan
exports.updateTagihan = (req, res) => {
  const { pelanggan_id, tahun_tagihan, bulan_tagihan, pemakaian } = req.body;
  const sql = `UPDATE tagihan SET pelanggan_id = ?, tahun_tagihan = ?, bulan_tagihan = ?, pemakaian = ? 
               WHERE id = ?`;
  db.query(sql, [pelanggan_id, tahun_tagihan, bulan_tagihan, pemakaian, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Tagihan berhasil diupdate' });
  });
};

// Hapus tagihan
exports.deleteTagihan = (req, res) => {
  db.query('DELETE FROM tagihan WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Tagihan berhasil dihapus' });
  });
};
