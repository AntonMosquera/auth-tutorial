import * as z from 'zod';

export const LoginSchema = z.object({
     email: z.string().email({
        message: "Please enter a valid email address",
     }),
    password: z.string().min(1, {
        message: "Password must be at least 8 characters",
    }),
});

export const RegisterSchema = z.object({
    email: z.string().email({
       message: "Please enter a valid email address",
    }),
   password: z.string().min(8, {
       message: "Password must be at least 8 characters",
   }),
   name: z.string().min(1, {
        message: "Name must be at least 1 character",
    }),
});