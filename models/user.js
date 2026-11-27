const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        ref: 'Users'
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    otp: {
        type: String,
        default: null
    },
    phoneNumber: {
        type: String,
        default: null
    },
    gender: {
        type: String,
        enum: ['Male', 'Female'],
        default: null
    },
    dateOfBirth: {
        type: String,
        default: null
    },
    profilePicture: {
        imagePath: {
            type: String,
            default: null
        },
        imageId: {
            type: String,
            default: null
        }
    },
    isOnBoard: {
        type: Boolean,
        default: false
    }


}, {
    timestamps: true
})

const userModel = mongoose.model('Users', userSchema)


module.exports = userModel