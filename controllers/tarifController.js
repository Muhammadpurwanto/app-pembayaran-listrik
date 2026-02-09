const db = require('../config/db');

// Tampilkan semua tarif
exports.getAllTarif = (req, res) => {
  db.query('SELECT * FROM tarif_listrik', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Ambil tarif berdasarkan ID
exports.getTarifById = (req, res) => {
  db.query('SELECT * FROM tarif_listrik WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0) return res.status(404).json({ message: 'Tarif tidak ditemukan' });
    res.json(result[0]);
  });
};

// Tambah tarif baru
exports.createTarif = (req, res) => {
  const { user_id, kdtarif, beban, tarif_perkwh } = req.body;
  db.query(
    'INSERT INTO tarif_listrik (user_id, kdtarif, beban, tarif_perkwh) VALUES (?, ?, ?, ?)',
    [user_id, kdtarif, beban, tarif_perkwh],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Tarif berhasil ditambahkan' });
    }
  );
};

// Update tarif
exports.updateTarif = (req, res) => {
  const { user_id, kdtarif, beban, tarif_perkwh } = req.body;
  db.query(
    'UPDATE tarif_listrik SET user_id = ?, kdtarif = ?, beban = ?, tarif_perkwh = ? WHERE id = ?',
    [user_id, kdtarif, beban, tarif_perkwh, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Tarif berhasil diupdate' });
    }
  );
};

// Hapus tarif
exports.deleteTarif = (req, res) => {
  db.query('DELETE FROM tarif_listrik WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Tarif berhasil dihapus' });
  });
};
