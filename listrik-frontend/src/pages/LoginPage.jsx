import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axiosSetup';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [alert, setAlert] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('hak_akses', res.data.user.hak_akses);

      if (res.data.user.hak_akses === 'admin') {
        navigate('/admin');
      } else {
        navigate('/tagihan');
      }
    } catch (err) {
      setAlert(err.response?.data?.message || 'Login gagal');
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h3 className="mb-4">Login</h3>
      {alert && <div className="alert alert-danger">{alert}</div>}
      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label className="form-label">Username:</label>
          <input type="text" className="form-control"
            value={username} onChange={(e) => setUsername(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Password:</label>
          <input type="password" className="form-control"
            value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button className="btn btn-primary w-100" type="submit">Login</button>
        <p className="mt-2 text-center">
          Belum punya akun? <a href="/register">Daftar di sini</a>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
