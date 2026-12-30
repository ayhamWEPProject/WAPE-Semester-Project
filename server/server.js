require('dotenv').config();
const express = require('express');
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const User = require('./models/User');
const Book = require('./models/Book');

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
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000,
  },
}));

const requireAuth = (req, res, next) => {
  if (!req.session.userId) return res.status(401).json({ error: 'Please log in first' });
  next();
};

// ---------- Accounts ----------
app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;
  if (typeof password !== 'string' || password.length < 8)
    return res.status(400).json({ error: 'Password must be at least 8 characters' });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username: String(username), passwordHash });
  req.session.userId = user._id.toString();
  res.status(201).json({ id: user._id, username: user.username });
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username: String(username) }).select('+passwordHash');
  const ok = user && await bcrypt.compare(String(password), user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Wrong username or password' });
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

// ---------- Books: CRUD ----------
app.get('/api/books', async (req, res) => {
  res.json(await Book.find().sort('-createdAt'));
});

app.get('/api/books/:id', async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
});

app.post('/api/books', requireAuth, async (req, res) => {
  const { title, author, genre, year } = req.body;
  const book = await Book.create({ title, author, genre, year, owner: req.session.userId });
  res.status(201).json(book);
});

// Only the owner of the book can continue
const requireOwner = async (req, res, next) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  if (book.owner.toString() !== req.session.userId)
    return res.status(403).json({ error: 'This book is not yours' });
  req.book = book;
  next();
};

app.put('/api/books/:id', requireAuth, requireOwner, async (req, res) => {
  const { title, author, genre, year } = req.body;
  req.book.set({ title, author, genre, year });
  res.json(await req.book.save());
});

app.delete('/api/books/:id', requireAuth, requireOwner, async (req, res) => {
  await req.book.deleteOne();
  res.status(204).end();
});

// ---------- Errors (must be last) ----------
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError')
    return res.status(400).json({ error: err.message });
  if (err.code === 11000) return res.status(409).json({ error: 'Username already taken' });
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

mongoose.connect(process.env.MONGO_URL).then(() => {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log('Server on port ' + port));
});
