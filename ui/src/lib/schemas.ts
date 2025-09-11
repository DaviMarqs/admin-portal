import { z } from "zod";

export const addressSchema = z.object({
  street: z.string().min(1, "Rua obrigatória"),
  number: z.string().min(1, "Número obrigatório"),
  complement: z.string().optional(),
  district: z.string().min(1, "Bairro obrigatório"),
  city: z.string().min(1, "Cidade obrigatória"),
  state: z.string().length(2, "Estado deve ter 2 letras"),
  zipCode: z.string().regex(/^\d{8}$/, "CEP inválido"),
});

export const clientSchema = z.object({
  name: z.string().min(1, "Nome obrigatório"),
  birthDate: z.string().min(1, "Data obrigatória"),
  cpf: z.string().regex(/^\d{11}$/, "CPF inválido"),
  rg: z.string().min(1, "RG obrigatório"),
  phone: z.string().min(1, "Telefone obrigatório"),
  addresses: z.array(addressSchema).min(1, "Informe pelo menos 1 endereço"),
});

export const clientWithoutAddressSchema = clientSchema.omit({
  addresses: true,
});

export const loginSchema = z.object({
  email: z.string().min(1, "Email obrigatório").email("Email inválido"),
  password: z.string().min(1, "Senha obrigatória"),
});

export const userSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  email: z.string().min(1, "Email é obrigatório").email("Email inválido"),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
});
