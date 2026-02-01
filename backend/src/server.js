require('dotenv').config();

if (!process.env.JWT_SECRET && process.env.NODE_ENV !== 'test') {
  console.warn('Warning: JWT_SECRET not set. Using default for development only.');
  process.env.JWT_SECRET = 'dev-secret-change-in-production';
}

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const dealsRoutes = require('./routes/deals');
const claimsRoutes = require('./routes/claims');

connectDB();

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000', credentials: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/deals', dealsRoutes);
app.use('/api/claims', claimsRoutes);

app.get('/api/health', (_, res) => res.json({ ok: true }));

app.use((req, res) => res.status(404).json({ success: false, message: 'Not found' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
