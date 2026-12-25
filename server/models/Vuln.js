const mongoose = require('mongoose');

module.exports = mongoose.model('Vuln', new mongoose.Schema({
  title: { type: String, required: true, trim: true, minlength: 3, maxlength: 60 },
  type: { type: String, enum: ['XSS', 'Injection', 'Access Control', 'Other'], required: true },
  part: { type: String, enum: ['frontend', 'backend'], required: true },
  severity: { type: Number, min: 1, max: 5, required: true },
  description: { type: String, trim: true, maxlength: 300 },
  fix: { type: String, trim: true, maxlength: 300 },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true }));
