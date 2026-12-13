import { SLIDES_DE_BOAS_VINDAS } from "../src/utils/slidesBoasVindas";

describe("slides de boas-vindas", () => {
  it("tem 4 slides, cada um com ilustração, título e texto", () => {
    expect(SLIDES_DE_BOAS_VINDAS).toHaveLength(4);

    for (const slide of SLIDES_DE_BOAS_VINDAS) {
      expect(slide.imagem).toBeTruthy();
      expect(slide.titulo.length).toBeGreaterThan(3);
      expect(slide.texto.length).toBeGreaterThan(10);
    }
  });

  it("usa ids diferentes em cada slide", () => {
    const ids = SLIDES_DE_BOAS_VINDAS.map((slide) => slide.id);

    expect(new Set(ids).size).toBe(ids.length);
  });
});
