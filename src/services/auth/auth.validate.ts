import z from "zod";

export const registerValidate = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["admin", "user"]),
});

export type registerType = z.infer<typeof registerValidate>;

export const loginValidate = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export type loginType = z.infer<typeof loginValidate>;

export const userValidate = z.object({
  userId: z.number(),
});

export type userType = z.infer<typeof userValidate>;
