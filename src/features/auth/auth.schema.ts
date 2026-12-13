import { z } from "zod";
export const registerSchema = z.object({
    email: z.email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters').max(100, 'Password must be less than 100 characters'),
    name: z.string()
})

export const loginSchema = z.object({
    email: z.email('Invalid email address'),
    password: z.string().min(1,"Password is required")
})

export const refreshTokenSchema = z.object({
    refreshToken : z.string().min(1, "Refresh token is required")
})

export const forgotPasswordSchema = z.object({
    email: z.email('Invalid email address')
})

export const resetPasswordSchema = z.object({
    token: z.string().min(1, 'Reset token is required'),
    newPassword: z.string().min(6,'password must be atleast 6 charaters').max(100,'password must be less than 100 characters')
})