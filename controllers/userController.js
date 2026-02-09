const db = require('../config/db');

// Cari pelanggan berdasarkan kode pelanggan
exports.getPelangganByKode = (req, res) => {
  const kode = req.params.kode;

  const sql = `SELECT pelanggan.*, tarif_listrik.kdtarif, tarif_listrik.beban, tarif_listrik.tarif_perkwh
               FROM pelanggan
               JOIN tarif_listrik ON pelanggan.tarif_listrik_id = tarif_listrik.id
               WHERE pelanggan.pelanggan_id = ?`;

  db.query(sql, [kode], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Pelanggan tidak ditemukan' });
    res.json(results[0]);
  });
};

// Cari tagihan berdasarkan kode pelanggan
exports.getTagihanByKode = (req, res) => {
  const kode = req.params.kode;

  const sql = `
    SELECT 
      tagihan.id, tagihan.pelanggan_id, tagihan.tahun_tagihan, tagihan.bulan_tagihan, tagihan.pemakaian,
      pelanggan.nama_pelanggan,
      tarif_listrik.tarif_perkwh
    FROM tagihan
    JOIN pelanggan ON tagihan.pelanggan_id = pelanggan.id
    JOIN tarif_listrik ON pelanggan.tarif_listrik_id = tarif_listrik.id
    WHERE pelanggan.pelanggan_id = ?
  `;

  db.query(sql, [kode], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

