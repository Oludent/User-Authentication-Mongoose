const userModel = require('../models/user');
const bcrypt = require('bcrypt');
const otpGenerator = require('otp-generator')
const sendEmail =  require('../utils/email')
const jwt = require('jsonwebtoken')
const cloudinary = require('../config/cloudinary')
const fs = require('fs')




exports.userSignUp = async(req, res)=>{
    try {
        const {firstName, lastName, email, password, confirmPassword} = req.body

        const user = await userModel.findOne({email: email.toLowerCase()})

        if(user){
            return res.status(404).json({
                messgae: `User with this email: ${email}, already exist, Please use a new email`
            })
        }

        const saltedRounds = await bcrypt.genSalt(10)
        const hassedPassword = await bcrypt.hash(password, saltedRounds)

        if(password !== confirmPassword){
            return res.status(400).json({
                message: `Password does not match`
            })
        }

        const otp = otpGenerator.generate(6, {upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false})

        const data = {
            firstName,
            lastName,
            email: email.toLowerCase(),
            password: hassedPassword,
            otp  
        }

        const newUser = await userModel.create(data)

        const emailContent = {
            name: newUser.firstName,
            email,
            subject: `Welcome to Software Development`,
            htmlContent: `<html><head></head><body><p>Hello ${newUser.firstName}.</p>We are thrilled to have you on board, please use the OTP below to verify your account. <br>${otp}</p></body></html>`

        }

        await sendEmail(emailContent)

        res.status(200).json({
            message: `User Sign Up is successful`,
            data: newUser
        })




    } catch (error) {
        res.status(500).json({
            message: error.mesaage
        })
    }
}



exports.verifyEmail = async (req, res)=>{
    try {
        const {email, otp} = req.body
        const user = await userModel.findOne({email: email.toLowerCase()})

        if(!user){
            return res.status(404).json({
                message: `User not found`
            })
        }

        if(user.otp !== otp){
            return res.status(400).json({
                message: `Inavid OTP`
            })
        }

        user.isVerified = true;
        user.status = "Active";
        user.otp = null


        await user.save()

        res.status(200).json({
            message: `Email verified successfully`,
            data: user
        })

    } catch (error) {
            res.status(500).json({
            message: error.message
        })  
    }
}



exports.login = async (req, res)=>{
    try {
        const {email, password} = req.body
        const user = await userModel.findOne({email: email.toLowerCase()})
        if(!user){
            return res.status(404).json({
                message: `User not found`
            })
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password)
        if(isPasswordCorrect == false){
            return res.status(400).json({
                message: `Invalid password`
            })
        }


        if(user.isVerified == false){
            return res.status(400).json({
                message: `User not verified, please check your email for the OTP sent to you`
            })
        }

        const token = await jwt.sign({
            id: user._id, 
            email: user.email
        }, process.env.JWT_SECRET, {expiresIn: '30 minutes'})


        res.status(200).json({
            message: `Login successful`,
            data: user,
            token
        })

    } catch (error) {
         res.status(500).json({
            message: error.message
        })  
    }
}


exports.forgotPassword = async (req, res)=>{
    try {
        const {email} = req.body
        const user = await userModel.findOne({email: email.toLowerCase()})
        if(!user){
            return res.status(404).json({
                message: `User not found!`
            })
        }
        const otp = otpGenerator.generate(6, {upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false})

        const emailContent = {
            subject: 'Password Reset',
            email,
            name: user.fullName,
            htlmContent:`<html><head></head><body>
            <p>Hello ${user.fullName}.</p>Your password reset was initialized, below is your OTP. If you did not initiate this request, please disregard this email.<br>${otp}</p>
            </body></html>`
        }

        user.otp = otp;

        await sendEmail(emailContent)
        await user.save()

        res.status(200).json({
            message: `Forgot Password is successful`
        })
    } catch (error) {
         res.status(500).json({
            message: error.message
        })  
    }
}


exports.resetPassword = async (req, res)=>{
    try {
        const {email, otp, newPassword, confirmPassword} = req.body
        const user = await userModel.findOne({email: email.toLowerCase()})

        if (!user){
            return res.status(404).json({
                message: `User not found`
            })
        }

        if (user.otp !== otp){
            return res.status(401).json({
                message: `Invalid OTP`
            })
        }

        if(newPassword !== confirmPassword){
            return res.status(400).json({
                message: `Confirm password does not match`
            })
        }

        const saltedRounds = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(newPassword, saltedRounds)
        user.password = hashedPassword
        user.otp = null

        await user.save()

        res.status(200).json({
            message: 'Password Reset Successfully'
        })

        
    } catch (error) {
         res.status(500).json({
            message: error.message
        })  
    }
}



exports.onBoardUser = async (req, res) => {
    try {
        const {id} = req.user
        const {phoneNumber, dateOfBirth, gender} = req.body
        const user = await userModel.findById(id)
        const file = req.file

        if (!user){
            return res.status(404).json({
                message: 'User not found'
            })
        }
        
        if (user.isOnBoard) {
            return res.status(400).json({
                message: 'User has already completed onboarding'
            });
        }

        const data = {
            phoneNumber,
            dateOfBirth,
            gender,
            isOnBoard: true
        }

        if (file) {
            if (user.profilePicture && user.profilePicture.imageId) {
                 await cloudinary.uploader.destroy(user.profilePicture.imageId);
            }

            const result = await cloudinary.uploader.upload(file.path);

            if (fs.existsSync(file.path)) {
                fs.unlinkSync(file.path);
            }

            data.profilePicture = {
                imagePath: result.secure_url,
                imageId: result.public_id
            };
        }


        const onboardUser = await userModel.findByIdAndUpdate(id, data, {new: true}).select('-password');

        res.status(200).json({
            message: `User Onboarded Successfully`,
            data: onboardUser
        })

        fs.unlinkSync(file.path)


    } catch (error) {
        res.status(500).json({
            message: error.message
        })  
    }
}




exports.getUserProfile = async (req, res)=>{
    try {
        const {id} = req.user

        const user = await userModel.findById(id).select(' firstName lastName gender dateOfBirth phoneNumber profilePicture isVerified')
        if(!user){
            return res.status(404).json({
                message: `User not found`
            })
        }
        res.status(200).json({
            message: `User Profile found!`,
            data: user
        })
    } catch (error) {
         res.status(500).json({
            message: error.message
        })  
    }
}



exports.getUser = async (req, res)=>{
    try {
        const {id} = req.user

        const user = await userModel.findById(id).select('-password')
        if(!user){
            return res.status(404).json({
                message: `User not found`
            })
        }
        res.status(200).json({
            message: `User Profile found!`,
            data: user
        })
    } catch (error) {
         res.status(500).json({
            message: error.message
        })  
    }
}