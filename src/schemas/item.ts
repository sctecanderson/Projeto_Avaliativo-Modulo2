import { z } from "zod";
import { CATEGORIAS } from "../types";

export const itemSchema = z.object({
  tipo: z.enum(["perdido", "achado"], {
    message: "Diga se você perdeu ou achou o objeto",
  }),
  titulo: z
    .string()
    .trim()
    .min(3, "O título precisa ter pelo menos 3 caracteres")
    .max(50, "O título pode ter no máximo 50 caracteres"),
  descricao: z
    .string()
    .trim()
    .min(10, "A descrição precisa ter pelo menos 10 caracteres")
    .max(300, "A descrição pode ter no máximo 300 caracteres"),
  categoria: z.enum(CATEGORIAS, { message: "Escolha uma categoria" }),
  local: z.string().trim().min(3, "Diga onde foi (mínimo de 3 caracteres)"),
});

export type FormularioItem = z.infer<typeof itemSchema>;
