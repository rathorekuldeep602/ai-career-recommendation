const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb://localhost:27017/ai-career-rec')
  .then(async () => {
    await User.deleteMany({});
    
    const users = [
      { name: 'Test User', email: 'test@test.com', password: 'password123' },
      { name: 'John Doe', email: 'john@example.com', password: 'password123' }
    ];
    
    for (let userData of users) {
      const user = new User(userData);
      await user.save();
    }
    
    console.log('✅ 2 test users seeded!');
    process.exit();
  });