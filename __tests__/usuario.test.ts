import { iniciais } from "../src/utils/usuario";

describe("iniciais", () => {
  it("usa a primeira letra do primeiro e do último nome", () => {
    expect(iniciais("Ana Paula Souza")).toBe("AS");
  });

  it("usa só uma letra quando há um nome", () => {
    expect(iniciais("carla")).toBe("C");
  });

  it("não quebra com nome vazio", () => {
    expect(iniciais("   ")).toBe("?");
  });
});
