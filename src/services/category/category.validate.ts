import z from "zod";

export const createCatValidate = z.object({
  name: z.string().min(3),
});

export type createCatType = z.infer<typeof createCatValidate>;

export const getAllCatValidate = z.object({
  page: z.number().min(1).default(1),
  limit: z.number().min(1).default(10),
  search: z.string().optional(),
});

export type getAllCatType = z.infer<typeof getAllCatValidate>;

export const updateCatValidate = z.object({
  name: z.string().min(3),
  categoryId: z.number(),
});

export type updateCatType = z.infer<typeof updateCatValidate>;

export const removeCatValidate = z.object({
  categoryId: z.number(),
});

export type removeCatType = z.infer<typeof removeCatValidate>;
