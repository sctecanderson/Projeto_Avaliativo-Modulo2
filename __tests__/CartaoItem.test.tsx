import { fireEvent, render, screen } from "@testing-library/react-native";
import CartaoItem from "../src/components/CartaoItem";
import type { Item } from "../src/types";

const item: Item = {
  id: "1",
  tipo: "achado",
  titulo: "Chaveiro azul",
  descricao: "Encontrado na praça",
  categoria: "Chaves",
  local: "Centro",
  coordenada: null,
  foto: "",
  status: "aberto",
  criadoEm: "2026-12-01T10:00:00.000Z",
  usuarioId: "u1",
  nomeContato: "Ana",
  whatsapp: "47999999999",
};

describe("CartaoItem", () => {
  it("mostra o botão de contato e avisa quando é tocado", async () => {
    const aoContatar = jest.fn();
    await render(
      <CartaoItem item={item} posicao={0} aoPressionar={jest.fn()} aoContatar={aoContatar} />,
    );

    await fireEvent.press(screen.getByText("É meu!"));

    expect(aoContatar).toHaveBeenCalledWith(item);
  });

  it("esconde o botão de contato quando o anúncio já foi resolvido", async () => {
    await render(
      <CartaoItem
        item={{ ...item, status: "resolvido" }}
        posicao={0}
        aoPressionar={jest.fn()}
        aoContatar={jest.fn()}
      />,
    );

    expect(screen.queryByText("É meu!")).toBeNull();
  });
});
