import * as yup from "yup";

const emailSchema = yup
  .string()
  .trim()
  .email("Enter a valid email")
  .required("Email is required");

const passwordSchema = yup
  .string()
  .required("Password is required")
  .min(6, "Password must contain at least 6 characters");

export const registerSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Name is required")
    .min(2, "Name must contain at least 2 characters"),
  email: emailSchema,
  password: passwordSchema,
});

export const loginSchema = yup.object({
  email: emailSchema,
  password: passwordSchema,
});

export type RegisterFormData = yup.InferType<typeof registerSchema>;

export type LoginFormData = yup.InferType<typeof loginSchema>;
