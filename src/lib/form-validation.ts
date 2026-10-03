import { z } from 'zod';
import { normalizeEthiopianPhone } from './utils';

export const loginFormSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginFormSchema = z.infer<typeof loginFormSchema>;

export const signupFormSchema = z.object({
  fullName: z.string().min(2, 'Full Name must be at least 2 characters'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || /^\+251[79]\d{8}$/.test(normalizeEthiopianPhone(val)), {
      message: 'Enter a valid Ethiopian phone (e.g. 0912345678 or 0712345678)',
    }),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least 1 uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least 1 number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least 1 special character'),
  confirmPassword: z.string().min(1, 'Confirm Password is required'),
  agreedToTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the Terms of Service and Privacy Policy',
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export type SignupFormSchema = z.infer<typeof signupFormSchema>;

export const contactFormSchema = z.object({
  fullName: z.string().min(2, 'Full Name must be at least 2 characters'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  subject: z.string().min(2, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  consent: z.boolean().refine((val) => val === true, {
    message: 'You must consent to processing your inquiry in accordance with our Privacy Policy',
  }),
});

export type ContactFormSchema = z.infer<typeof contactFormSchema>;

export const verifyEmailFormSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  otp: z
    .string()
    .min(6, 'Code must be 6 digits')
    .max(6, 'Code must be 6 digits')
    .regex(/^\d{6}$/, 'Code must be 6 digits'),
});

export type VerifyEmailFormSchema = z.infer<typeof verifyEmailFormSchema>;

export const forgotPasswordFormSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
});

export type ForgotPasswordFormSchema = z.infer<typeof forgotPasswordFormSchema>;

export const resetPasswordFormSchema = z
  .object({
    email: z.string().min(1, 'Email is required').email('Invalid email address'),
    otp: z
      .string()
      .min(6, 'Code must be 6 digits')
      .max(6, 'Code must be 6 digits')
      .regex(/^\d{6}$/, 'Code must be 6 digits'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password must contain at least 1 uppercase letter')
      .regex(/[0-9]/, 'Password must contain at least 1 number')
      .regex(/[^A-Za-z0-9]/, 'Password must contain at least 1 special character'),
    confirmPassword: z.string().min(1, 'Confirm Password is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

export type ResetPasswordFormSchema = z.infer<typeof resetPasswordFormSchema>;

export const phoneLoginSchema = z.object({
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .refine((val) => /^\+251[79]\d{8}$/.test(normalizeEthiopianPhone(val)), {
      message: 'Enter a valid Ethiopian phone (e.g. 0912345678 or 0712345678)',
    })
    .transform((val) => normalizeEthiopianPhone(val)),
});

export type PhoneLoginSchema = z.infer<typeof phoneLoginSchema>;

export const phoneSignupSchema = z.object({
  fullName: z.string().min(2, 'Full Name must be at least 2 characters'),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .refine((val) => /^\+251[79]\d{8}$/.test(normalizeEthiopianPhone(val)), {
      message: 'Enter a valid Ethiopian phone (e.g. 0912345678 or 0712345678)',
    })
    .transform((val) => normalizeEthiopianPhone(val)),
});

export type PhoneSignupSchema = z.infer<typeof phoneSignupSchema>;

export const phoneOtpSchema = z.object({
  otp: z
    .string()
    .min(6, 'Code must be 6 digits')
    .max(6, 'Code must be 6 digits')
    .regex(/^\d{6}$/, 'Code must be 6 digits'),
});

export type PhoneOtpSchema = z.infer<typeof phoneOtpSchema>;

