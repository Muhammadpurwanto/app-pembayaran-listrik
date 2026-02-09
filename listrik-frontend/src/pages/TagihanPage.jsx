import React, { useEffect, useState } from 'react';
import API from '../api/axiosSetup';

function TagihanPage() {
  const [tagihan, setTagihan] = useState([]);
  const [pelangganList, setPelangganList] = useState([]);
  const [form, setForm] = useState({
    pelanggan_id: '',
    tahun_tagihan: '',
    bulan_tagihan: '',
    pemakaian: ''
  });
  const [editId, setEditId] = useState(null);

  const fetchData = async () => {
    const [resTagihan, resPelanggan] = await Promise.all([
      API.get('/tagihan'),
      API.get('/pelanggan')
    ]);
    setTagihan(resTagihan.data);
    setPelangganList(resPelanggan.data);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await API.put(`/tagihan/${editId}`, form);
    } else {
      await API.post('/tagihan', form);
    }
    setForm({
      pelanggan_id: '',
      tahun_tagihan: '',
      bulan_tagihan: '',
      pemakaian: ''
    });
    setEditId(null);
    fetchData();
  };

  const handleEdit = (item) => {
    setForm({
      pelanggan_id: item.pelanggan_id,
      tahun_tagihan: item.tahun_tagihan,
      bulan_tagihan: item.bulan_tagihan,
      pemakaian: item.pemakaian
    });
    setEditId(item.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus tagihan ini?')) {
      await API.delete(`/tagihan/${id}`);
      fetchData();
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Kelola Tagihan</h3>

      <form onSubmit={handleSubmit} className="row g-2 mb-4">
        <div className="col-md-3">
          <select className="form-select"
            value={form.pelanggan_id}
            onChange={e => setForm({ ...form, pelanggan_id: e.target.value })}
            required>
            <option value="">Pilih Pelanggan</option>
            {pelangganList.map(p => (
              <option key={p.id} value={p.id}>{p.pelanggan_id} - {p.nama_pelanggan}</option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <input type="number" className="form-control" placeholder="Tahun"
            value={form.tahun_tagihan} onChange={e => setForm({ ...form, tahun_tagihan: e.target.value })} required />
        </div>
        <div className="col-md-2">
          <input type="number" className="form-control" placeholder="Bulan"
            value={form.bulan_tagihan} onChange={e => setForm({ ...form, bulan_tagihan: e.target.value })} required />
        </div>
        <div className="col-md-3">
          <input type="number" className="form-control" placeholder="Pemakaian (kWh)"
            value={form.pemakaian} onChange={e => setForm({ ...form, pemakaian: e.target.value })} required />
        </div>
        <div className="col-md-2 d-grid">
          <button className="btn btn-primary" type="submit">
            {editId ? 'Update' : 'Tambah'}
          </button>
        </div>
      </form>

      <div className="row">
        {tagihan.map(t => (
          <div className="col-md-4 mb-3" key={t.id}>
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Pelanggan: {t.nama_pelanggan}</h5>
                <p className="card-text">
                  Bulan/Tahun: {t.bulan_tagihan}/{t.tahun_tagihan} <br />
                  Pemakaian: <strong>{t.pemakaian} kWh</strong>
                </p>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(t)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(t.id)}>Hapus</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TagihanPage;
