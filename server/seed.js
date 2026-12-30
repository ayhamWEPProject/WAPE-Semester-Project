require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Book = require('./models/Book');
const books = require('../client/src/books.json');

async function seed() {
  await mongoose.connect(process.env.MONGO_URL);
  const passwordHash = await bcrypt.hash(process.env.DEMO_PASSWORD, 10);
  const user = await User.create({ username: 'demo', passwordHash });
  await Book.insertMany(books.map(b => ({ ...b, owner: user._id })));
  console.log('Added ' + books.length + ' books');
  await mongoose.disconnect();
}

seed();
