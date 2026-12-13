import { fireEvent, render, screen } from "@testing-library/react-native";
import BotaoAcao from "../src/components/BotaoAcao";

test("o botão mostra o texto e avisa quando é tocado", async () => {
  const aoTocar = jest.fn();
  await render(<BotaoAcao texto="É meu!" onPress={aoTocar} />);

  await fireEvent.press(screen.getByText("É meu!"));

  expect(aoTocar).toHaveBeenCalledTimes(1);
});
