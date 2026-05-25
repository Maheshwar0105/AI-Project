const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error('\n================================================================');
        console.error('DATABASE CONNECTION ERROR:');
        console.error(error.message);
        console.error('----------------------------------------------------------------');
        console.error('If you are using MongoDB Atlas, this is likely because your current');
        console.error('IP address is not whitelisted.');
        console.error('\nTo fix this:');
        console.error('1. Log in to your MongoDB Atlas Account.');
        console.error('2. Go to "Network Access" under the Security section on the left sidebar.');
        console.error('3. Click "Add IP Address".');
        console.error('4. Choose "Allow Access From Anywhere" (0.0.0.0/0) for testing, or');
        console.error('   click "Add Current IP Address".');
        console.error('5. Click "Confirm" and wait 1 minute for changes to deploy.');
        console.error('================================================================\n');
        process.exit(1);
    }
};

module.exports = connectDB;
