import { formatarData } from "../src/utils/datas";

describe("formatarData", () => {
  test("mostra dia, mês e ano", () => {
    expect(formatarData("2026-12-01T15:00:00.000Z")).toBe("01/12/2026");
  });

  test("data inválida não quebra", () => {
    expect(formatarData("isso não é data")).toBe("data desconhecida");
  });
});
