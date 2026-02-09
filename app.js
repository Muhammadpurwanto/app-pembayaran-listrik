const express = require('express');
const cors = require('cors');
require('dotenv').config();
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files
// app.use(express.static(path.join(__dirname, 'public')));

// Semua ROUTE API dulu
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tarif', require('./routes/tarifRoutes'));
app.use('/api/pelanggan', require('./routes/pelangganRoutes'));
app.use('/api/tagihan', require('./routes/tagihanRoutes'));
app.use('/api/user', require('./routes/userRoutes'));

// Fallback terakhir (harus setelah semua /api route)
// app.get('index', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public', 'index.html'));
// });

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
