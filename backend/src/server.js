const express = require('express')
const cookieParser = require('cookie-parser')
require('dotenv').config()
const connectDB = require('./lib/db')
const authRouter = require('./routes/authRoutes')
const  messageRouter = require('./routes/messageRoutes')

const app = express()
const PORT = process.env.PORT || 3500
app.use(express.json())

app.use('/api/auth', authRouter)
app.use('/api/message/', messageRouter)


connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Listening on PORT: ${PORT}`)
    })
})