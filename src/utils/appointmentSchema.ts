import * as yup from "yup";

export const appointmentSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .required("Name is required"),

  phone: yup
    .string()
    .required("Phone is required")
    .matches(/^\+380\d{9}$/, "Enter a valid phone number"),

  time: yup
    .string()
    .required("Meeting time is required")
    .oneOf(
      ["09:00", "09:30", "10:00", "10:30"],
      "Please select a meeting time",
    ),

  email: yup
    .string()
    .trim()
    .email("Enter a valid email address")
    .required("Email is required"),

  comment: yup.string().trim().required("Comment is required"),
});

export type AppointmentFormData = yup.InferType<typeof appointmentSchema>;
