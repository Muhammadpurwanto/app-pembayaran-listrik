import React, { useState } from 'react';
import API from '../api/axiosSetup';
import LogoutButton from '../components/LogoutButton';

function TagihanUser() {
  const [kode, setKode] = useState('');
  const [pelanggan, setPelanggan] = useState(null);
  const [tagihan, setTagihan] = useState([]);
  const [error, setError] = useState('');

  const handleCari = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const resPelanggan = await API.get(`/user/pelanggan/${kode}`);
      const resTagihan = await API.get(`/user/tagihan/${kode}`);
      setPelanggan(resPelanggan.data);
      setTagihan(resTagihan.data);
    } catch (err) {
      setPelanggan(null);
      setTagihan([]);
      setError('Data tidak ditemukan');
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Cek Tagihan Listrik Anda</h3>
      <LogoutButton />

      <form onSubmit={handleCari} className="row g-2 mb-4" style={{ maxWidth: '400px' }}>
        <div className="col-8">
          <input type="text" className="form-control" placeholder="Masukkan ID Pelanggan"
            value={kode} onChange={(e) => setKode(e.target.value)} required />
        </div>
        <div className="col-4">
          <button className="btn btn-primary w-100" type="submit">Cari</button>
        </div>
      </form>

      {error && <div className="alert alert-danger">{error}</div>}

      {pelanggan && (
        <div className="mb-4">
          <h5>Data Pelanggan</h5>
          <ul className="list-group">
            <li className="list-group-item"><strong>ID:</strong> {pelanggan.pelanggan_id}</li>
            <li className="list-group-item"><strong>Nama:</strong> {pelanggan.nama_pelanggan}</li>
            <li className="list-group-item"><strong>Alamat:</strong> {pelanggan.alamat}</li>
            <li className="list-group-item"><strong>Kode Tarif:</strong> {pelanggan.kdtarif}</li>
          </ul>
        </div>
      )}

     {tagihan.length > 0 && (
        <>
            <h5>Riwayat Tagihan</h5>
            <table className="table table-bordered">
            <thead>
                <tr>
                <th>Bulan</th>
                <th>Tahun</th>
                <th>Pemakaian (kWh)</th>
                <th>Total Pembayaran</th>
                </tr>
            </thead>
            <tbody>
                {tagihan.map(t => {
                const total = t.pemakaian * t.tarif_perkwh;
                return (
                    <tr key={t.id}>
                    <td>{t.bulan_tagihan}</td>
                    <td>{t.tahun_tagihan}</td>
                    <td>{t.pemakaian}</td>
                    <td>Rp {total.toLocaleString('id-ID')}</td>
                    </tr>
                );
                })}
            </tbody>
            </table>
        </>
        )}

    </div>
  );
}

export default TagihanUser;
