const request = require('supertest');
const express = require('express');
const app = express();
const db = require('../config/db');
require('dotenv').config();

const tokenStore = require('./utils/token');
app.use(express.json());
app.use('/api/auth', require('../routes/authRoutes'));
app.use('/api/tarif', require('../routes/tarifRoutes'));

beforeAll(async () => {

  // Login
  const login = await request(app).post('/api/auth/login').send({
    username: 'admin',
    password: 'admin123'
  });
  tokenStore.setToken(login.body.token);
});

afterAll(done => {
  const tables = ['tarif_listrik'];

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

describe('Tarif Listrik API', () => {
  it('should create a new tarif', async () => {
    const res = await request(app)
      .post('/api/tarif')
      .set('Authorization', `Bearer ${tokenStore.getToken()}`)
      .send({
        user_id: 1,
        kdtarif: 'T001',
        beban: 25000,
        tarif_perkwh: 1700
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Tarif berhasil ditambahkan');
  });

  it('should get all tarif', async () => {
    const res = await request(app)
      .get('/api/tarif')
      .set('Authorization', `Bearer ${tokenStore.getToken()}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0].id).toBe(1); // karena sudah TRUNCATE

    createdTarifId = res.body[0].id;
  });

  it('should get tarif by id', async () => {
    const res = await request(app)
      .get(`/api/tarif/${createdTarifId}`)
      .set('Authorization', `Bearer ${tokenStore.getToken()}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.kdtarif).toBe('T001');
  });

  it('should update tarif by id', async () => {
    const res = await request(app)
      .put(`/api/tarif/${createdTarifId}`)
      .set('Authorization', `Bearer ${tokenStore.getToken()}`)
      .send({
        user_id: 1,
        kdtarif: 'T001',
        beban: 30000,
        tarif_perkwh: 1900
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Tarif berhasil diupdate');
  });

  it('should delete tarif by id', async () => {
    const res = await request(app)
      .delete(`/api/tarif/${createdTarifId}`)
      .set('Authorization', `Bearer ${tokenStore.getToken()}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Tarif berhasil dihapus');
  });
});
