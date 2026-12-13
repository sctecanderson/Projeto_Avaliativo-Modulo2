function doisDigitos(numero: number): string {
  return String(numero).padStart(2, "0");
}

// "2026-12-01T14:30:00.000Z" vira "01/12/2026".
export function formatarData(dataIso: string): string {
  const data = new Date(dataIso);

  if (Number.isNaN(data.getTime())) {
    return "data desconhecida";
  }

  const dia = doisDigitos(data.getDate());
  const mes = doisDigitos(data.getMonth() + 1);

  return `${dia}/${mes}/${data.getFullYear()}`;
}
