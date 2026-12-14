import { render, screen } from "@testing-library/react-native";
import MarcaBruscando from "../src/components/MarcaBruscando";

test("a logo aparece com o nome do app para leitores de tela", async () => {
  await render(<MarcaBruscando altura={40} />);

  expect(screen.getByLabelText("Bruscando")).toBeTruthy();
});
