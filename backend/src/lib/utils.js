const jwt = require('jsonwebtoken')
require('dotenv').config()

const generateToken = (userId, res) => {
    const JWT_SECRET = process.env.JWT_SECRET
    if (!JWT_SECRET) {
        throw new Error(`JWT_SECRET is not configure!`)
    }

    const token = jwt.sign({userId}, JWT_SECRET, {
        expiresIn: '1d'
    })

    res.cookie('jwt', token, {
        maxAge: 7*24*60*60*1000,
        httpOnly: true,
        sameSite: 'None',
        secure: process.env.NODE_END === 'development' ? false : true
    })

    return token
}

module.exports = generateToken