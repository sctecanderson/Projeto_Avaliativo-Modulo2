import { z } from "zod";

export const cadastroSchema = z.object({
  nome: z.string().trim().min(2, "Diga seu nome (mínimo de 2 letras)"),
  whatsapp: z
    .string()
    .trim()
    .refine((valor) => {
      const numeros = valor.replace(/\D/g, "");
      return numeros.length >= 10 && numeros.length <= 13;
    }, "Informe o WhatsApp com DDD, ex.: 47 99999-0000"),
  email: z.string().trim().email("Digite um e-mail válido"),
  senha: z.string().min(6, "A senha precisa ter pelo menos 6 caracteres"),
});

export type FormularioCadastro = z.infer<typeof cadastroSchema>;
