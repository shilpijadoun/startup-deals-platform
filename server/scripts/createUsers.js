const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/user');

const MONGO_URI = 'mongodb://0.0.0.0/startup';

const users = [
  {
    name: 'Admin One',
    email: 'admin1@test.com',
    password: 'Admin@123',
    type: 'admin',
  },
  {
    name: 'Admin Two',
    email: 'admin2@test.com',
    password: 'Admin@123',
    type: 'admin',
  },
  {
    name: 'Normal User',
    email: 'user@test.com',
    password: 'User@123',
    type: 'user',
  },
];

async function seedUsers() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('DB connected');

    for (const u of users) {
      const exists = await User.findOne({ email: u.email });
      if (exists) {
        console.log(`Skipping ${u.email} (already exists)`);
        continue;
      }

      const hashedPassword = await bcrypt.hash(u.password, 10);

      await User.create({
        name: u.name,
        email: u.email,
        password: hashedPassword,
        type: u.type,
      });

      console.log(`Created ${u.type}: ${u.email}`);
    }

    console.log('Seeding completed');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedUsers();