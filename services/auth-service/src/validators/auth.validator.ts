import Joi from 'joi';

export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required().messages({
    'string.min': 'Name must be at least 2 characters long',
    'any.required': 'Name is required'
  }),
  email: Joi.string().email().optional().allow(''),
  phone: Joi.string().max(20).required().messages({
    'any.required': 'Phone number is required'
  }),
  address: Joi.string().max(500).optional(),
  password: Joi.string().min(6).max(128).required().messages({
    'string.min': 'Password must be at least 6 characters long',
    'any.required': 'Password is required'
  }),
  confirmPassword: Joi.string().valid(Joi.ref('password')).required().messages({
    'any.only': 'Passwords do not match',
    'any.required': 'Confirm password is required'
  })
});

export const loginSchema = Joi.object({
  phone: Joi.string().required().messages({
    'any.required': 'Phone number is required'
  }),
  password: Joi.string().required()
});

export const refreshTokenSchema = Joi.object({
  refreshToken: Joi.string().required()
});

export const changePasswordSchema = Joi.object({
  currentPassword: Joi.string().required(),
  newPassword: Joi.string().min(6).max(128).required().messages({
    'string.min': 'New password must be at least 6 characters long'
  })
});

export const forgotPasswordSchema = Joi.object({
  email: Joi.string().email().required()
});

export const resetPasswordSchema = Joi.object({
  token: Joi.string().required(),
  newPassword: Joi.string().min(6).max(128).required()
});

export const adminUpdateUserSchema = Joi.object({
  name: Joi.string().min(2).max(100).optional(),
  email: Joi.string().email().optional().allow('', null),
  phone: Joi.string().max(20).optional(),
  address: Joi.string().max(500).optional().allow('', null),
  role: Joi.string().valid('SUPER_ADMIN', 'ADMIN', 'MODERATOR', 'CUSTOMER').optional(),
  permissions: Joi.array().items(Joi.string()).optional().allow(null),
  isActive: Joi.boolean().optional()
});
