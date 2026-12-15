// Todas as cores, espaçamentos e raios do app ficam aqui.
// Paleta calma: um verde profundo como cor da marca (vem da logo), neutros
// frios para o fundo e vermelho suave só para o que foi "perdido".
export const cores = {
  primaria: "#117A4D",
  primariaEscura: "#0B4F33",
  // Verde-menta bem claro: fundo de destaques suaves (nada de cores gritantes).
  destaque: "#E3F3EA",
  textoSobreDestaque: "#0B4F33",
  fundo: "#F5F8F6",
  superficie: "#FFFFFF",
  borda: "#E2E9E4",
  prata: "#C3CEC7",
  texto: "#13221A",
  textoSuave: "#5B6B62",
  textoSobrePrimaria: "#FFFFFF",
  perdido: "#D8434B",
  achado: "#117A4D",
  resolvido: "#8B978F",
  erro: "#B3261E",
  aviso: "#FFF3D6",
  cinzaClaro: "#E9EDEA",
  cinzaClaroEscuro: "#DCE2DE",
  erroSuave: "#FDECEA",
  // Transparências usadas por cima de fotos e telas.
  veuEscuro: "rgba(0,0,0,0.55)",
  veuTransparente: "rgba(0,0,0,0)",
  veuVerde: "rgba(0,20,8,0.88)",
  fundoDaCelebracao: "rgba(0,72,24,0.94)",
  iconeSobreFoto: "rgba(255,255,255,0.35)",
  textoSobreFoto: "rgba(255,255,255,0.85)",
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
