const Joi = require ('joi')


exports.userValidator = (req, res, next) =>{
    const userSchema = Joi.object({
      firstName: Joi.string().trim().pattern(new RegExp("^[A-Za-z]{3,}$")).required().messages({
            "any.required": "First name is required",
            "string.empty": "First name cannot be empty",
            "string.pattern.base": "First name must be Letters Only, and must be at least 3 characters"

        }),
        lastName: Joi.string().trim().pattern(new RegExp("^[A-Za-z]{3,}$")).required().messages({
            "any.required": "Last name is required",
            "string.empty": "Last name cannot be empty",
            "string.pattern.base": "Last name must contain Letter Only and must be at least 3 characters "
        }),
        email: Joi.string().trim().email().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),
        password: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$'
)).required().messages({
            "any.required": "Password is required",
            "string.empty": "Password is not allowed to be empty",
            "string.pattern.base": "Password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"
        }),
        confirmPassword: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$'
)).required().messages({
            "any.required": "Confrim password is required",
            "string.empty": "Confirm password is not allowed to be empty",
            "string.pattern.base": "Confirm password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"
        }),
        
    })

    const {error} = userSchema.validate(req.body)
    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })

    }

next()    
};


exports.userVerifyEmailValidator = (req, res, next)=>{
     const emailSchema = Joi.object({
        email: Joi.string().trim().email().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),
       otp: Joi.string().trim().required().messages({
             "any.required": "OTP is required",
             "string.empty": "OTP cannot be empty"
        }),

    })

    
    const {error} = emailSchema.validate(req.body)
    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })

    }

next()    
};


exports.userLoginValidator = (req, res, next) =>{
    const loginSchema = Joi.object({
        email: Joi.string().trim().email().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),
        password: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$'
)).required().messages({
            "any.required": "Password is required",
            "string.empty": "Password is not allowed to be empty",
            "string.pattern.base": "Password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"
        })

    })

    
    const {error} = loginSchema.validate(req.body)
    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })

    }

next()    
};




exports.userResetPasswordValidator = (req, res, next)=>{
    const resetSchema = Joi.object({
         email: Joi.string().trim().email().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),
        otp: Joi.string().trim().required().messages({
             "any.required": "OTP is required",
             "string.empty": "OTP cannot be empty"
        }),
        newPassword: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$'
)).required().messages({
            "any.required": "New password is required",
            "string.empty": "New password is not allowed to be empty",
            "string.pattern.base": "New password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"
        }),
        confirmPassword: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$'
)).required().messages({
            "any.required": "Confrim password is required",
            "string.empty": "Confirm password is not allowed to be empty",
            "string.pattern.base": "Confirm password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"
        })


    })


    const {error} = resetSchema.validate(req.body)
    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })

    }


next()
};


exports.UpdateUserProfileValidator = (req, res, next) =>{
    const updateSchema = Joi.object({
        phoneNumber: Joi.string().trim().pattern(new RegExp("^[0-9+\\-\\s()]+$")).required().messages({
            "any.required": "Phone number is required",
            "string.empty": "Phone number cannot be empty",
            "string.pattern.base": "Phone must contain only numbers, spaces, plus, minus, and parentheses"
        }),
        gender: Joi.string().valid('Male', 'Female').trim().required().messages({
            "any.required": "Gender is required",
            "string.empty": "Gender cannot be empty",
            "any.only": "Gender must be either Male or Female"
        }),
        dateOfBirth: Joi.string().required().messages({
            "any.required": "Birth of Birth is required",
            "string.empty": "Birth of Birth cannot be empty"
        }),
    })

    
    const {error} = updateSchema.validate(req.body)
    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })

    }


next()
}