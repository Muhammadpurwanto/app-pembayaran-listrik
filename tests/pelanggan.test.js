const request = require('supertest');
const express = require('express');
const app = express();
const db = require('../config/db');
require('dotenv').config();

const tokenStore = require('./utils/token');
app.use(express.json());
app.use('/api/auth', require('../routes/authRoutes'));
app.use('/api/tarif', require('../routes/tarifRoutes'));
app.use('/api/pelanggan', require('../routes/pelangganRoutes'));

beforeAll(async () => {

  // Login
  const login = await request(app).post('/api/auth/login').send({
    username: 'admin',
    password: 'admin123'
  });
  tokenStore.setToken(login.body.token);

  // Tambah 1 tarif terlebih dahulu
  await request(app)
    .post('/api/tarif')
    .set('Authorization', `Bearer ${tokenStore.getToken()}`)
    .send({
      user_id: 1,
      kdtarif: 'T001',
      beban: 20000,
      tarif_perkwh: 1500
    });
});

afterAll(done => {
  const tables = ['tagihan', 'pelanggan', 'tarif_listrik'];

  db.query('SET FOREIGN_KEY_CHECKS = 0', err => {
    if (err) throw err;

    let cleared = 0;
    tables.forEach(table => {
      db.query(`TRUNCATE TABLE ${table}`, err => {
        if (err) console.error(`Gagal TRUNCATE ${table}:`, err);
        cleared++;
        if (cleared === tables.length) {
          db.query('SET FOREIGN_KEY_CHECKS = 1', () => {
            db.end();
            done();
          });
        }
      });
    });
  });
});



describe('Pelanggan API', () => {
  it('should create a new pelanggan', async () => {
    const res = await request(app)
      .post('/api/pelanggan')
      .set('Authorization', `Bearer ${tokenStore.getToken()}`)
      .send({
        tarif_listrik_id: 1,
        pelanggan_id: 'PEL-999',
        nama_pelanggan: 'Testing Pelanggan',
        alamat: 'Jl. Testing No.1'
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Pelanggan berhasil ditambahkan');
  });

  it('should get all pelanggan', async () => {
    const res = await request(app)
      .get('/api/pelanggan')
      .set('Authorization', `Bearer ${tokenStore.getToken()}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
