const mongoose = require('mongoose');

// Fake accounts for the lab only. Passwords are plain on purpose, to show the attack.
module.exports = mongoose.model('LabUser', new mongoose.Schema({
  username: String,
  password: String,
  secret: String,
}));
