require('dotenv').config();
const express = require('express');
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const User = require('./models/User');
const Vuln = require('./models/Vuln');
const LabUser = require('./models/LabUser');

const app = express();

app.set('trust proxy', 1);
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URL }),
  cookie: {
    httpOnly: true, // JavaScript can't read the cookie, so XSS can't steal it
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000,
  },
}));

const requireAuth = (req, res, next) => {
  if (!req.session.userId) return res.status(401).json({ error: 'سجّل دخول أول' });
  next();
};

// ---------- Accounts ----------
app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;
  if (typeof password !== 'string' || password.length < 8)
    return res.status(400).json({ error: 'كلمة السر 8 أحرف على الأقل' });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username: String(username), passwordHash });
  req.session.userId = user._id.toString();
  res.status(201).json({ id: user._id, username: user.username });
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  // String() blocks NoSQL injection: {"$ne": null} becomes the text "[object Object]"
  const user = await User.findOne({ username: String(username) }).select('+passwordHash');
  const ok = user && await bcrypt.compare(String(password), user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'الاسم أو كلمة السر غلط' });
  req.session.userId = user._id.toString();
  res.json({ id: user._id, username: user.username });
});

app.post('/api/logout', (req, res) => {
  req.session.destroy(() => res.clearCookie('connect.sid').status(204).end());
});

app.get('/api/me', requireAuth, async (req, res) => {
  const user = await User.findById(req.session.userId);
  res.json({ id: user._id, username: user.username });
});

// ---------- Vulnerabilities: CRUD ----------
app.get('/api/vulns', async (req, res) => {
  res.json(await Vuln.find().sort('-createdAt'));
});

app.get('/api/vulns/:id', async (req, res) => {
  const vuln = await Vuln.findById(req.params.id);
  if (!vuln) return res.status(404).json({ error: 'مش موجودة' });
  res.json(vuln);
});

app.post('/api/vulns', requireAuth, async (req, res) => {
  const { title, type, part, severity, description, fix } = req.body;
  const vuln = await Vuln.create({ title, type, part, severity, description, fix, owner: req.session.userId });
  res.status(201).json(vuln);
});

// Blocks Broken Access Control: only the owner passes
const requireOwner = async (req, res, next) => {
  const vuln = await Vuln.findById(req.params.id);
  if (!vuln) return res.status(404).json({ error: 'مش موجودة' });
  if (vuln.owner.toString() !== req.session.userId)
    return res.status(403).json({ error: 'هذا السجل مش إلك' });
  req.vuln = vuln;
  next();
};

app.put('/api/vulns/:id', requireAuth, requireOwner, async (req, res) => {
  const { title, type, part, severity, description, fix } = req.body;
  req.vuln.set({ title, type, part, severity, description, fix });
  res.json(await req.vuln.save());
});

app.delete('/api/vulns/:id', requireAuth, requireOwner, async (req, res) => {
  await req.vuln.deleteOne();
  res.status(204).end();
});

// ---------- Lab: only the fake LabUser accounts can be attacked ----------
app.post('/api/lab/login', async (req, res) => {
  const { username, password } = req.body;
  const user = req.query.mode === 'vulnerable'
    ? await LabUser.findOne({ username, password })
    : await LabUser.findOne({ username: String(username), password: String(password) });
  if (!user) return res.status(401).json({ error: 'الاسم أو كلمة السر غلط' });
  req.session.labUser = user.username;
  res.json({ message: 'دخلت كـ ' + user.username });
});

app.get('/api/lab/secret/:username', async (req, res) => {
  if (req.query.mode !== 'vulnerable' && req.params.username !== req.session.labUser)
    return res.status(403).json({ error: 'هذا السر مش إلك' });
  const user = await LabUser.findOne({ username: req.params.username });
  if (!user) return res.status(404).json({ error: 'مش موجود' });
  res.json({ message: user.username + ': ' + user.secret });
});

// ---------- Errors (must be last) ----------
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError')
    return res.status(400).json({ error: err.message });
  if (err.code === 11000) return res.status(409).json({ error: 'الاسم مستخدم' });
  console.error(err);
  res.status(500).json({ error: 'صار خطأ بالسيرفر' });
});

mongoose.connect(process.env.MONGO_URL).then(() => {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log('Server on port ' + port));
});
