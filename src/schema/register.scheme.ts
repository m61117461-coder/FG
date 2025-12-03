import * as z from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .nonempty("This field can't be empty")
      .min(2, "Min length is 2")
      .max(10, "Max length is 10"),
    email: z.string().email("Invalid email").nonempty("This field can't be empty"),
    password: z.string().nonempty("This field can't be empty").min(6, "Min length is 6"),
    rePassword: z.string().nonempty("This field can't be empty"),
    phone: z
      .string()
      .regex(/^01[0251][0-9]{8}$/, "Invalid Egyptian phone number"),
    location: z.string().nonempty("This field can't be empty"),
  })
  .refine((data) => data.password === data.rePassword, {
    path: ["rePassword"], 
    message: "Password and RePassword do not match",
  });

export type registerSchemaType = z.infer<typeof registerSchema>;
