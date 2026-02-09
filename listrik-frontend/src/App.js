import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import DashboardAdmin from './pages/DashboardAdmin';
import Tarif from './pages/TarifPage';
import Pelanggan from './pages/PelangganPage';
import Tagihan from './pages/TagihanPage';
import TagihanUser from './pages/TagihanUser';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/" element={<LoginPage />} />
        <Route path="/admin" element={<DashboardAdmin />} />
        <Route path="/admin/tarif" element={<Tarif />} />
        <Route path="/admin/pelanggan" element={<Pelanggan />} />
        <Route path="/admin/tagihan" element={<Tagihan />} />
        <Route path="/tagihan" element={<TagihanUser />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
