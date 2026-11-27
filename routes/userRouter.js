const router = require('express').Router()




const {userSignUp, verifyEmail, login, forgotPassword, resetPassword, onBoardUser, getUserProfile, getUser } = require('../controllers/userController')

const {userValidator, userVerifyEmailValidator, userLoginValidator, userResetPasswordValidator, UpdateUserProfileValidator, } = require('../middleware/validation')

const {authenticate} = require('../middleware/authorization')

const upload = require('../middleware/multer')


router.post('/usersignup', userValidator,userSignUp),
router.post('/verify-email',userVerifyEmailValidator , verifyEmail);
router.post('/userlogin',userLoginValidator, login);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', userResetPasswordValidator, resetPassword);
router.get('/auth' , authenticate, getUser)
router.patch('/onboard-user', authenticate, UpdateUserProfileValidator, upload.single('profilePicture'), onBoardUser);
router.get('/get-profile', authenticate,  getUserProfile )

module.exports = router