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
app.use('/api/tagihan', require('../routes/tagihanRoutes'));

beforeAll(async () => {

const login = await request(app).post('/api/auth/login').send({
    username: 'admin',
    password: 'admin123'
  });

  tokenStore.setToken(login.body.token);

  // ➕ Buat 1 tarif listrik
  await request(app)
    .post('/api/tarif')
    .set('Authorization', `Bearer ${tokenStore.getToken()}`)
    .send({
      user_id: 1,
      kdtarif: 'T001',
      beban: 20000,
      tarif_perkwh: 1500
    });

  // ➕ Buat 1 pelanggan
  await request(app)
    .post('/api/pelanggan')
    .set('Authorization', `Bearer ${tokenStore.getToken()}`)
    .send({
      tarif_listrik_id: 1,
      pelanggan_id: 'PEL-999',
      nama_pelanggan: 'Pelanggan Uji',
      alamat: 'Jl. Unit Test No. 1'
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


describe('Tagihan API (CRUD)', () => {
  it('should create a tagihan for pelanggan', async () => {
    const res = await request(app)
      .post('/api/tagihan')
      .set('Authorization', `Bearer ${tokenStore.getToken()}`)
      .send({
        // pelanggan_id: 'PEL-999',
        tahun_tagihan: 2025,
        bulan_tagihan: 7,
        pemakaian: 120
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Tagihan berhasil ditambahkan');
  });

  it('should get all tagihan', async () => {
    const res = await request(app)
      .get('/api/tagihan')
      .set('Authorization', `Bearer ${tokenStore.getToken()}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

});
