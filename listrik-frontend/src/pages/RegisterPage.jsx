import React, { useState } from 'react';
import API from '../api/axiosSetup';
import { useNavigate } from 'react-router-dom';

function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    try {
      // Kirim request register
      await API.post('/auth/register', { username, password });

      // Jika berhasil, arahkan ke halaman login
      window.alert('Registrasi berhasil! Silakan login.');
      navigate('/');
    } catch (err) {
      // Tangani berbagai kemungkinan error
      if (err.response) {
        // Server balas error (4xx / 5xx)
        console.error('Server error:', err.response.data);
        setErrorMessage(err.response.data?.message || 'Registrasi gagal');
      } else if (err.request) {
        // Tidak ada balasan
        console.error('No response:', err.request);
        setErrorMessage('Tidak bisa terhubung ke server.');
      } else {
        // Kesalahan lain
        console.error('Unexpected error:', err.message);
        setErrorMessage('Terjadi kesalahan saat registrasi.');
      }
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h3 className="mb-4">Register</h3>

      {errorMessage && (
        <div className="alert alert-danger">{errorMessage}</div>
      )}

      <form onSubmit={handleRegister}>
        <div className="mb-3">
          <label className="form-label">Username:</label>
          <input
            type="text"
            className="form-control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoFocus
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password:</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-success w-100">
          Register
        </button>
        <p className="mt-2 text-center">
          Sudah punya akun? <a href="/">Login</a>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;
