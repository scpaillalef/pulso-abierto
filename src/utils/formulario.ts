import { z } from 'zod';
export const esquemaConsulta = z.object({
  busqueda: z.string().trim().min(2, 'Ingresa al menos 2 caracteres, sin contar espacios.'),
  criterio: z.enum(['todos', 'nombre', 'simbolo'], { error: 'Selecciona un criterio válido.' }),
});
export type ValoresConsulta = z.infer<typeof esquemaConsulta>;
