import { z } from "zod";

export const geographySchema = z.object({
  id: z.any().optional(),
  name: z.string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede exceder los 100 caracteres"),
  code: z.string()
    .min(1, "El código es requerido")
    .max(10, "El código no puede exceder los 10 caracteres"),
});
