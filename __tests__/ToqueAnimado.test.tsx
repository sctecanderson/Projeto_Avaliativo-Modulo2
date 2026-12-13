import { fireEvent, render, screen } from "@testing-library/react-native";
import { Text } from "react-native";
import EsqueletoMural from "../src/components/EsqueletoMural";
import ToqueAnimado from "../src/components/ToqueAnimado";

jest.mock("expo-haptics", () => ({
  selectionAsync: jest.fn(() => Promise.resolve()),
}));

describe("ToqueAnimado", () => {
  it("chama onPress quando é tocado", async () => {
    const aoTocar = jest.fn();

    await render(
      <ToqueAnimado onPress={aoTocar} accessibilityLabel="Tocar aqui">
        <Text>Conteúdo</Text>
      </ToqueAnimado>,
    );

    await fireEvent.press(screen.getByLabelText("Tocar aqui"));

    expect(aoTocar).toHaveBeenCalledTimes(1);
  });

  it("vibra ao ser tocado quando vibrar está ligado", async () => {
    const Haptics = require("expo-haptics");

    await render(
      <ToqueAnimado onPress={jest.fn()} vibrar accessibilityLabel="Vibrar">
        <Text>Conteúdo</Text>
      </ToqueAnimado>,
    );

    await fireEvent.press(screen.getByLabelText("Vibrar"));

    expect(Haptics.selectionAsync).toHaveBeenCalled();
  });
});

describe("EsqueletoMural", () => {
  it("avisa leitores de tela que o mural está carregando", async () => {
    await render(<EsqueletoMural quantidade={3} />);

    expect(screen.getByLabelText("Carregando o mural")).toBeTruthy();
  });
});
