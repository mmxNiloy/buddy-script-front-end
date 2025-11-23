import z from "zod";

export const PasswordValidator = z
  .string()
  .min(6, "Password must be at least 6 characters")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/\d/, "Password must contain at least one number")
  .regex(
    /[!@#$%^&*(),.?":{}|<>]/,
    "Password must contain at least one special character"
  );

export const LoginDto = z.object({
  email: z.email(),
  password: PasswordValidator,
});

export type TLoginDto = z.infer<typeof LoginDto>;

export const RegistrationDto = z
  .object({
    firstName: z.string().nonempty({
      error: "First name is required",
    }),
    lastName: z.string().nonempty({
      error: "Last name is required",
    }),
    email: z.email(),
    password: PasswordValidator,
    confirmPassword: PasswordValidator,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type TRegistrationDto = z.infer<typeof RegistrationDto>;
