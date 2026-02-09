import React, { useEffect, useState } from 'react';
import API from '../api/axiosSetup';

function TarifPage() {
  const [tarif, setTarif] = useState([]);
  const [form, setForm] = useState({ user_id: 1, kdtarif: '', beban: '', tarif_perkwh: '' });
  const [editId, setEditId] = useState(null);

  const fetchTarif = async () => {
    const res = await API.get('/tarif');
    setTarif(res.data);
  };

  useEffect(() => { fetchTarif(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await API.put(`/tarif/${editId}`, form);
    } else {
      await API.post('/tarif', form);
    }
    setForm({ user_id: 1, kdtarif: '', beban: '', tarif_perkwh: '' });
    setEditId(null);
    fetchTarif();
  };

  const handleEdit = (item) => {
    setForm({
      user_id: item.user_id,
      kdtarif: item.kdtarif,
      beban: item.beban,
      tarif_perkwh: item.tarif_perkwh
    });
    setEditId(item.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus tarif ini?')) {
      await API.delete(`/tarif/${id}`);
      fetchTarif();
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Kelola Tarif Listrik</h3>

      <form onSubmit={handleSubmit} className="row g-2 mb-4">
        <div className="col-md-3">
          <input type="text" className="form-control" placeholder="Kode Tarif"
            value={form.kdtarif} onChange={e => setForm({ ...form, kdtarif: e.target.value })} required />
        </div>
        <div className="col-md-3">
          <input type="number" className="form-control" placeholder="Beban"
            value={form.beban} onChange={e => setForm({ ...form, beban: e.target.value })} required />
        </div>
        <div className="col-md-3">
          <input type="number" className="form-control" placeholder="Tarif per KWH"
            value={form.tarif_perkwh} onChange={e => setForm({ ...form, tarif_perkwh: e.target.value })} required />
        </div>
        <div className="col-md-3 d-grid">
          <button className="btn btn-primary" type="submit">
            {editId ? 'Update' : 'Tambah'}
          </button>
        </div>
      </form>

      <div className="row">
        {tarif.map((item) => (
          <div className="col-md-4 mb-3" key={item.id}>
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{item.kdtarif}</h5>
                <p className="card-text">
                  Beban: <strong>{item.beban}</strong><br />
                  Tarif/kWh: <strong>{item.tarif_perkwh}</strong>
                </p>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(item)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.id)}>Hapus</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TarifPage