const mongoose = require('mongoose')
require('dotenv').config()

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.DATABASE_URI);
        console.log('MongoDB connected', connect.connection.host)
    } catch (error) {
        console.error('Failed to connect to MongoDB', error)
        process.exit(1)
    }
}

module.exports = connectDB