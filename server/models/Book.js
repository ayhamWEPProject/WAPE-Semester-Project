const mongoose = require('mongoose');

module.exports = mongoose.model('Book', new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  author: { type: String, required: true, trim: true, maxlength: 100 },
  genre: { type: String, required: true, trim: true, maxlength: 40 },
  year: { type: Number, required: true, min: 0, max: 2100 },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true }));
