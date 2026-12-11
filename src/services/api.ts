import axios from "axios";

// O endereço da API fica no .env (EXPO_PUBLIC_API_URL). Mudou o IP? Reinicie o Expo.
export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000",
  timeout: 8000,
});
