const express = require('express')
const { signUp, login, logout, updatePic } = require('../controllers/authControllers')


const authRouter = express.Router()

authRouter.post('/signup', signUp)
authRouter.post('/login', login)
authRouter.post('/logout', logout)

// authRouter.put()

// authRouter.get()


module.exports = authRouter

