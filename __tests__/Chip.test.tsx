import { fireEvent, render, screen } from "@testing-library/react-native";
import Chip from "../src/components/Chip";

test("o chip avisa quando é tocado", async () => {
  const aoTocar = jest.fn();
  await render(<Chip texto="Achados" ativo={false} onPress={aoTocar} />);

  await fireEvent.press(screen.getByText("Achados"));

  expect(aoTocar).toHaveBeenCalledTimes(1);
});
