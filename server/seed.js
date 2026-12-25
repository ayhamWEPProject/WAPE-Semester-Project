require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Vuln = require('./models/Vuln');
const LabUser = require('./models/LabUser');
const data = require('../client/src/vulns.json');

async function seed() {
  await mongoose.connect(process.env.MONGO_URL);
  const passwordHash = await bcrypt.hash(process.env.DEMO_PASSWORD, 10);
  const user = await User.create({ username: 'demo', passwordHash });
  await Vuln.insertMany(data.map(v => ({ ...v, owner: user._id })));
  await LabUser.insertMany([
    { username: 'admin', password: 'Adm1n-2026', secret: 'FLAG{admin-secret}' },
    { username: 'ali', password: 'ali123', secret: 'FLAG{ali-secret}' },
    { username: 'sara', password: 'sara123', secret: 'FLAG{sara-secret}' },
  ]);
  console.log('Added ' + data.length + ' records');
  await mongoose.disconnect();
}

seed();
