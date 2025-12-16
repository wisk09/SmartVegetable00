const express = require('express');
const cors = require('cors');
const pool = require('./db');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// POST /api/register
// Expects { username, email, password }
app.post('/api/register', async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    // Check if username or email exists
    const [existing] = await pool.execute('SELECT user_id FROM `user` WHERE username = ? OR email = ? LIMIT 1', [username, email]);
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Username or email already exists' });
    }

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    // Insert user (profile_picture omitted)
  const [result] = await pool.execute('INSERT INTO `user` (username, password, email) VALUES (?, ?, ?)', [username, hashed, email]);

  // Fetch created_at and is_active for the new user
  const [newRows] = await pool.execute('SELECT user_id, username, email, created_at, is_active FROM `user` WHERE user_id = ? LIMIT 1', [result.insertId]);
  const newUser = newRows[0];

  return res.status(201).json({ ok: true, user: newUser });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/login
// Expects { email, password }
app.post('/api/login', async (req, res) => {
  // Accepts { role: 'user'|'admin', email?, username?, password }
  const { role = 'user', email, username, password } = req.body;
  if (!password || (role === 'user' && !email) || (role === 'admin' && !username)) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    if (role === 'admin') {
      // Authenticate admin by username
      const [rows] = await pool.execute('SELECT admin_id, username, password FROM `admin` WHERE username = ? LIMIT 1', [username]);
      if (rows.length === 0) return res.status(401).json({ error: 'Invalid credentials' });
      const admin = rows[0];
      const match = await bcrypt.compare(password, admin.password);
      if (!match) return res.status(401).json({ error: 'Invalid credentials' });
      return res.json({ ok: true, admin: { admin_id: admin.admin_id, username: admin.username } });
    }

    // Default: user authentication by email
    const [rows] = await pool.execute('SELECT user_id, username, password, is_active FROM `user` WHERE email = ? LIMIT 1', [email]);
    if (rows.length === 0) return res.status(401).json({ error: 'Invalid credentials' });
    const user = rows[0];
    if (!user.is_active) return res.status(403).json({ error: 'Account is inactive' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });
    return res.json({ ok: true, user: { user_id: user.user_id, username: user.username } });
  } catch (err) {
    console.error('Login error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/admin/create
// Expects { username, password }
app.post('/api/admin/create', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    // Check if admin already exists
    const [existing] = await pool.execute('SELECT admin_id FROM `admin` WHERE username = ? LIMIT 1', [username]);
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Admin already exists' });
    }

    // Hash password and insert
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.execute('INSERT INTO `admin` (username, password) VALUES (?, ?)', [username, hashed]);

    return res.status(201).json({ ok: true, adminId: result.insertId });
  } catch (err) {
    console.error('Create admin error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Health endpoint to verify server and DB connectivity
app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT 1 as ok');
    return res.json({ ok: true, db: !!rows });
  } catch (err) {
    console.error('Health check DB error:', err && err.code ? err.code : err);
    return res.status(500).json({ ok: false, error: 'DB error' });
  }
});

const port = process.env.PORT || 4000;

async function start() {
  try {
    // Test DB connection before starting
    const conn = await pool.getConnection();
    await conn.ping();
    conn.release();
    console.log('DB connection successful');

    app.listen(port, () => console.log(`Server listening on ${port}`));
  } catch (err) {
    console.error('Failed to connect to database at startup:', err && err.code ? err.code : err);
    console.error('Check your server/.env and ensure MySQL is running and the database exists.');
    process.exit(1);
  }
}

start();
