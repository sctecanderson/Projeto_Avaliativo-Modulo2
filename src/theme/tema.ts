// Todas as cores, espaçamentos e raios do app ficam aqui.
// Paleta tirada do brasão de Brusque: verde do escudo, amarelo da coroa,
// vermelho da fita e prata da faixa.
export const cores = {
  primaria: "#006C30",
  primariaEscura: "#004818",
  destaque: "#FCE400",
  textoSobreDestaque: "#00330F",
  fundo: "#F2F6F1",
  superficie: "#FFFFFF",
  borda: "#D9E0D6",
  prata: "#D8D8D8",
  texto: "#14231A",
  textoSuave: "#4F5D54",
  textoSobrePrimaria: "#FFFFFF",
  perdido: "#C0000C",
  achado: "#187A38",
  resolvido: "#7C867F",
  erro: "#B3000B",
} as const;

export const espaco = {
  pequeno: 8,
  medio: 16,
  grande: 24,
} as const;

export const raio = {
  pequeno: 8,
  medio: 14,
  grande: 20,
  pilula: 999,
} as const;

// Sombras suaves e em camadas dão a sensação de "cartão flutuando",
// em vez de bordas duras. Android usa elevation, iOS usa shadow*.
export const sombra = {
  suave: {
    shadowColor: "#0B2A16",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  forte: {
    shadowColor: "#0B2A16",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 8,
  },
} as const;

export const tipografia = {
  titulo: { fontSize: 28, fontWeight: "800", letterSpacing: -0.5 },
  subtitulo: { fontSize: 17, fontWeight: "700", letterSpacing: -0.2 },
  corpo: { fontSize: 15, fontWeight: "500" },
  legenda: { fontSize: 12, fontWeight: "700", letterSpacing: 0.6 },
} as const;
