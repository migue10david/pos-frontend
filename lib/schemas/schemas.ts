import z from "zod/v3";

export const SignInFormSchema = z.object({
  email: z.string().email(),
  password: z.string()
})

export type SignInValues = z.infer<typeof SignInFormSchema>;

export const SignUpFormSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string()
})

export type SignUpValues = z.infer<typeof SignUpFormSchema>;

export const ProductSchema = z.object({
  name: z.string(),
  code: z.string(),
  cost: z.number().min(1),
  price: z.number().min(1),
  stock: z.number().min(1),
})

export type ProductValues = z.infer<typeof ProductSchema>;

export const UpdateProductSchema = z.object({
  name: z.string(),
  price: z.number().min(1),
})

export type UpdateProductValues = z.infer<typeof UpdateProductSchema>;

export const CreateMovementSchema = z.object({
  type: z.enum(["IN"]),
  quantity: z.number().min(1),
})

export type CreateMovementValues = z.infer<typeof CreateMovementSchema>;