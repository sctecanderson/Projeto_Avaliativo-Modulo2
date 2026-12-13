import type { Item } from "../src/types";
import {
  limparTelefone,
  montarLinkWhatsApp,
  montarTextoParaCompartilhar,
  textoDoBotaoWhatsApp,
} from "../src/utils/whatsapp";

const itemDeExemplo: Item = {
  id: "1",
  tipo: "achado",
  titulo: "Chave com chaveiro de coruja",
  descricao: "Molho com 3 chaves.",
  categoria: "Chaves",
  local: "Praça Barão de Schneeburg",
  coordenada: null,
  foto: "",
  status: "aberto",
  criadoEm: "2026-12-01T15:00:00.000Z",
  usuarioId: "1",
  nomeContato: "Ana",
  whatsapp: "47999990001",
};

describe("limparTelefone", () => {
  test("acrescenta o 55 na frente do número", () => {
    expect(limparTelefone("47999990001")).toBe("5547999990001");
  });

  test("remove parênteses, espaços e traços", () => {
    expect(limparTelefone("(47) 99999-0001")).toBe("5547999990001");
  });

  test("não repete o 55 se o número já tem", () => {
    expect(limparTelefone("+55 47 99999-0001")).toBe("5547999990001");
  });
});

describe("montarLinkWhatsApp", () => {
  test("começa com wa.me, o número com 55 e a mensagem codificada", () => {
    const link = montarLinkWhatsApp(itemDeExemplo);

    expect(link.startsWith("https://wa.me/5547999990001?text=")).toBe(true);
    expect(link).toContain(encodeURIComponent("Oi, Ana!"));
    expect(link).not.toContain(" ");
  });

  test("a mensagem muda quando o item é perdido", () => {
    const link = montarLinkWhatsApp({ ...itemDeExemplo, tipo: "perdido" });

    expect(decodeURIComponent(link)).toContain("você perdeu");
  });
});

describe("textos do detalhe", () => {
  test("botão é 'É meu!' para achado e 'Eu achei!' para perdido", () => {
    expect(textoDoBotaoWhatsApp(itemDeExemplo)).toBe("É meu!");
    expect(textoDoBotaoWhatsApp({ ...itemDeExemplo, tipo: "perdido" })).toBe(
      "Eu achei!",
    );
  });

  test("texto de compartilhar traz título e local", () => {
    const texto = montarTextoParaCompartilhar(itemDeExemplo);

    expect(texto).toContain("Chave com chaveiro de coruja");
    expect(texto).toContain("Praça Barão de Schneeburg");
  });
});
