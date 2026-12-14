import { fireEvent, render, screen } from "@testing-library/react-native";
import Avatar from "../src/components/Avatar";
import { semFoto } from "../src/services/sessao";
import type { Usuario } from "../src/types";

const usuario: Usuario = {
  id: "1",
  nome: "Ana Souza",
  email: "ana@bruscando.app",
  whatsapp: "47999990001",
  foto: "data:image/jpeg;base64,AAAA",
};

describe("semFoto", () => {
  it("tira a foto grande antes de guardar a sessão", () => {
    const guardado = semFoto(usuario);

    expect(guardado.foto).toBeUndefined();
    expect(guardado.nome).toBe("Ana Souza");
  });
});

describe("Avatar", () => {
  it("mostra as iniciais quando não há foto", async () => {
    await render(<Avatar nome="Ana Souza" />);

    expect(screen.getByText("AS")).toBeTruthy();
  });

  it("vira um botão de trocar foto quando pode editar", async () => {
    const aoEditar = jest.fn();
    await render(<Avatar nome="Ana Souza" aoEditar={aoEditar} />);

    await fireEvent.press(screen.getByLabelText("Trocar a foto do perfil"));

    expect(aoEditar).toHaveBeenCalledTimes(1);
  });
});
