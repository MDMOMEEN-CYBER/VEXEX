const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');
require('dotenv').config({ path: 'd:\\VEIN_PAY\\vexex-backend\\.env' });

async function resetPassword() {
    await mongoose.connect(process.env.MONGO_URI);
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('1234', salt);
    
    // Update the momeen user
    await User.updateOne({ phone: '1234567890' }, { password: hashedPassword });
    
    // Update the faru user
    await User.updateOne({ phone: '1234567801' }, { password: hashedPassword });
    
    console.log("Passwords updated");
    process.exit(0);
}

resetPassword();
