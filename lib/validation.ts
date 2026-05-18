import { z } from "zod";

export const consultationSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .max(20, "Phone number is too long"),
  address: z
    .string()
    .min(5, "Please enter your address or city")
    .max(200, "Address is too long"),
  preferredDate: z.string().min(1, "Please select a preferred date"),
  preferredTime: z.enum(["Morning", "Afternoon", "Evening"], {
    message: "Please select a preferred time",
  }),
  monthlyBill: z.string().optional(),
  message: z.string().max(1000, "Message is too long").optional(),
  website: z.string().max(0, "Invalid submission").optional(),
});

export type ConsultationFormData = z.infer<typeof consultationSchema>;
