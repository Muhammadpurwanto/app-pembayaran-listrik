const request = require('supertest');
const express = require('express');
const app = express();
const db = require('../config/db');
require('dotenv').config();

app.use(express.json());
app.use('/api/auth', require('../routes/authRoutes'));

afterAll(() => {
  db.end();
});
describe('Auth API', () => {



  // it('should register a new user', async () => {
  //   const res = await request(app).post('/api/auth/register').send({
  //     username: 'user',
  //     password: 'user123'
  //   });

  //   expect(res.statusCode).toBe(200);
  //   expect(res.body.message).toBe('Registrasi berhasil!');
  // });

  it('should login existing user', async () => {
    const res = await request(app).post('/api/auth/login').send({
      username: 'admin',
      password: 'admin123',
    });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.username).toBe('admin');
  });
});
