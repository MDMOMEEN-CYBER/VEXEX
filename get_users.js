const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config({ path: 'd:\\VEIN_PAY\\vexex-backend\\.env' });

async function getUsers() {
    await mongoose.connect(process.env.MONGO_URI);
    const users = await User.find();
    console.log(users);
    process.exit(0);
}
getUsers();
