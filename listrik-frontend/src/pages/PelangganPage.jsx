import React, { useEffect, useState } from 'react';
import API from '../api/axiosSetup';

function PelangganPage() {
  const [pelanggan, setPelanggan] = useState([]);
  const [tarifList, setTarifList] = useState([]);
  const [form, setForm] = useState({
    tarif_listrik_id: '',
    pelanggan_id: '',
    nama_pelanggan: '',
    alamat: ''
  });
  const [editId, setEditId] = useState(null);

  const fetchData = async () => {
    const [resPelanggan, resTarif] = await Promise.all([
      API.get('/pelanggan'),
      API.get('/tarif')
    ]);
    setPelanggan(resPelanggan.data);
    setTarifList(resTarif.data);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await API.put(`/pelanggan/${editId}`, form);
    } else {
      await API.post('/pelanggan', form);
    }
    setForm({
      tarif_listrik_id: '',
      pelanggan_id: '',
      nama_pelanggan: '',
      alamat: ''
    });
    setEditId(null);
    fetchData();
  };

  const handleEdit = (p) => {
    setForm({
      tarif_listrik_id: p.tarif_listrik_id,
      pelanggan_id: p.pelanggan_id,
      nama_pelanggan: p.nama_pelanggan,
      alamat: p.alamat
    });
    setEditId(p.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Hapus pelanggan ini?')) {
      await API.delete(`/pelanggan/${id}`);
      fetchData();
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Kelola Pelanggan</h3>

      <form onSubmit={handleSubmit} className="row g-2 mb-4">
        <div className="col-md-3">
          <input type="text" className="form-control" placeholder="Pelanggan ID"
            value={form.pelanggan_id} onChange={e => setForm({ ...form, pelanggan_id: e.target.value })} required />
        </div>
        <div className="col-md-3">
          <input type="text" className="form-control" placeholder="Nama"
            value={form.nama_pelanggan} onChange={e => setForm({ ...form, nama_pelanggan: e.target.value })} required />
        </div>
        <div className="col-md-3">
          <input type="text" className="form-control" placeholder="Alamat"
            value={form.alamat} onChange={e => setForm({ ...form, alamat: e.target.value })} required />
        </div>
        <div className="col-md-2">
          <select className="form-select"
            value={form.tarif_listrik_id}
            onChange={e => setForm({ ...form, tarif_listrik_id: e.target.value })}
            required>
            <option value="">Pilih Tarif</option>
            {tarifList.map(t => (
              <option key={t.id} value={t.id}>{t.kdtarif}</option>
            ))}
          </select>
        </div>
        <div className="col-md-1 d-grid">
          <button className="btn btn-primary" type="submit">
            {editId ? 'Update' : 'Tambah'}
          </button>
        </div>
      </form>

      <div className="row">
        {pelanggan.map(p => (
          <div className="col-md-4 mb-3" key={p.id}>
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{p.nama_pelanggan}</h5>
                <p className="card-text">
                  ID: <strong>{p.pelanggan_id}</strong><br />
                  Alamat: {p.alamat}<br />
                  Tarif: {p.kdtarif}
                </p>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(p)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>Hapus</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PelangganPage;
