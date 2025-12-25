import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// demo user + token (mock auth)
const DEMO_USER = { id: 1, name: 'Demo User', email: 'demo@vibe.delivery', company: 'Vibe Demo', token: 'demo-token-123' };
const DEMO_PASS = 'password';
const DEMO_TOKEN = DEMO_USER.token;

// add in-memory users list for register/login demo
const USERS = [DEMO_USER];

// in-memory parcels
const PARCELS = [];

// simple ping for frontend dev proxy
app.get('/api/ping', (req, res) => {
  res.json({ msg: 'pong', time: Date.now() });
});

// register endpoint (mock)
app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  const exists = USERS.find((u) => u.email === email);
  if (exists) return res.status(409).json({ error: 'Email already registered' });

  const id = USERS.length + 1;
  const token = `token-${Date.now()}`;
  const user = { id, name, email, company: '', token };
  USERS.push(user);

  return res.json({ token, user });
});

// login endpoint (mock)
app.post('/api/login', (req, res) => {
  const { email, password } = req.body || {};
  const user = USERS.find((u) => u.email === email);
  if ((email === DEMO_USER.email && password === DEMO_PASS) || (user && password === DEMO_PASS)) {
    const token = email === DEMO_USER.email ? DEMO_TOKEN : `token-${Date.now()}`;
    // attach token to user record if not demo
    if (user && user.token !== token) user.token = token;
    return res.json({ token, user: user || DEMO_USER });
  }
  return res.status(401).json({ error: 'Invalid credentials' });
});

// get current user by token
app.get('/api/me', (req, res) => {
  const auth = (req.headers.authorization || '').split(' ')[1];
  if (!auth) return res.status(401).json({ error: 'Unauthorized' });
  // find user by token
  const user = USERS.find((u) => u.token === auth);
  if (user) return res.json({ user });
  return res.status(401).json({ error: 'Unauthorized' });
});

/*
  Pricing strategy (BDT):
  - base fee: 50 BDT
  - distance: 30 BDT per km
  - weight surcharge: 20 BDT per kg for kg over 5kg
  - speed multiplier: express x1.5, standard x1.0
  - fuel surcharge: +5% of subtotal
  - service fee: +2% of subtotal
  - minimum total: 60 BDT
*/
app.post('/api/parcels', (req, res) => {
  const auth = (req.headers.authorization || '').split(' ')[1];
  if (!auth) return res.status(401).json({ error: 'Unauthorized' });
  const user = USERS.find((u) => u.token === auth);
  if (!user) return res.status(401).json({ error: 'Unauthorized' });

  const {
    pickupAddress = '',
    dropoffAddress = '',
    distanceKm = 1,
    weightKg = 1,
    speed = 'standard',
    description = ''
  } = req.body || {};

  // parse numbers safely
  const dist = Math.max(0, Number(distanceKm) || 0);
  const weight = Math.max(0, Number(weightKg) || 0);

  // BDT pricing constants
  const base = 50.0;           // BDT
  const perKm = 30.0;         // BDT per km
  const weightSurchargePerKg = 20.0; // BDT per kg over 5kg
  const weightSurcharge = Math.max(0, weight - 5) * weightSurchargePerKg;
  const speedMultiplier = (speed === 'express') ? 1.5 : 1.0;

  let subtotal = (base + perKm * dist + weightSurcharge) * speedMultiplier;

  const fuel = subtotal * 0.05;
  const service = subtotal * 0.02;

  let total = subtotal + fuel + service;
  if (total < 60.0) total = 60.0; // minimum in BDT

  const breakdown = {
    currency: 'BDT',
    currencySymbol: '৳',
    base: Number(base.toFixed(2)),
    distanceCharge: Number((perKm * dist).toFixed(2)),
    weightSurcharge: Number(weightSurcharge.toFixed(2)),
    speedMultiplier,
    subtotal: Number(subtotal.toFixed(2)),
    fuelSurcharge: Number(fuel.toFixed(2)),
    serviceFee: Number(service.toFixed(2)),
    total: Number(total.toFixed(2))
  };

  const parcel = {
    id: PARCELS.length + 1,
    userId: user.id,
    pickupAddress,
    dropoffAddress,
    distanceKm: dist,
    weightKg: weight,
    speed,
    description,
    createdAt: Date.now(),
    breakdown
  };
  PARCELS.push(parcel);

  return res.json({ parcelId: parcel.id, breakdown });
});

// placeholder for static built frontend if desired
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
// app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')));

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
