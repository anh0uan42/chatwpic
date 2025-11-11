const User = require('../model/User')
const bcrypt = require('bcryptjs')
const generateToken = require('../lib/utils')
const messageRouter = require('../routes/messageRoutes')
const cloudinary = require('../lib/cloudinary')


const signUp = async (req, res) => {
    const { fullName, email, password } = req.body

    if (!fullName || !email || !password) {
        return res.status(400).json({ message: "All field are required!"})
    }
    if (password.length < 6) {
        return res.status(400).json({ message: 'Password has to be longer than 6 characters'})
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const user = await User.findOne({ email })
    if (user) return res.status(400).json({ message: `Email is already exist!`})

    const hashedPassword =  await bcrypt.hash(password, 10)
    try {
        const newUser = await User.create({
            fullName,
            email,
            password: hashedPassword
        })

        if (newUser) {

            generateToken(newUser._id, res)
            newUser.save()

            res.status(201).json({
                _id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email,
                profilePic: newUser.profilePic
            })
        } else {
            res.status(400).jon({ message: 'Invalid data'})
        }
        
    } catch (error) {
        console.log('Couldnot create new user!')
    }

    
}

const login = async (req, res) => {
    const { email, password } = req.body
    if (!email || !password) {
        return res.status(400).json({ message: "User not found" })
    }

    try {
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({ message: 'User not found!!'})
        }

        const matchedPwd = await bcrypt.compare(password, user.password)
        if (!matchedPwd) {
            return res.status(400).json({ message: 'Invalid credentials!'})
        }

        generateToken(user._id, res)

        res.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            profilePic: user.profilePic
        })
    } catch (error) {
        console.error('Error loging in!!', error)
        res.status(500).json({ message: "Internal server error!"})
    }
}

const logout = async (req, res) => {
    res.cookie('jwt', '', { maxAge: 0 })
    res.status(200).json({ message: 'Log out successful!' })
}

const updatePic = async (req, res) => {
    try {
        const { profilePic } = req.body;
        if (!profilePic) {
            return res.status(400).json({ message: 'Profile picture is required!'})
        }
    
        const userId = req.user._id
    
        const uploadPic = await cloudinary.uploader.upload(profilePic)
    
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { profilePic: uploadPic.secure_url},
            { new: true }
        )
        res.status(200).json(updatedUser)
    } catch (error) {
        console.log('Couldnt update', error)
        res.status(500).json({ message: 'Internal server error!'})
    }
}

module.exports = {
    signUp,
    login,
    logout,
    updatePic
}