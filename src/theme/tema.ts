// Todas as cores, espaçamentos e raios do app ficam aqui.
// Paleta provisória: trocar pelas cores oficiais de Brusque quando forem confirmadas.
export const cores = {
  primaria: "#1F5FA8",
  primariaEscura: "#143F73",
  destaque: "#F2B705",
  fundo: "#F4F7FB",
  superficie: "#FFFFFF",
  borda: "#DCE3EC",
  texto: "#1B2430",
  textoSuave: "#5B6776",
  textoSobrePrimaria: "#FFFFFF",
  perdido: "#D64545",
  achado: "#1E8E5A",
  resolvido: "#8A94A3",
  erro: "#B3261E",
} as const;

export const espaco = {
  pequeno: 8,
  medio: 16,
  grande: 24,
} as const;

export const raio = {
  pequeno: 8,
  medio: 14,
  pilula: 999,
} as const;

export const tema = { cores, espaco, raio };
