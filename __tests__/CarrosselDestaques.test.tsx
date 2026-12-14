import { fireEvent, render, screen } from "@testing-library/react-native";
import CarrosselDestaques from "../src/components/CarrosselDestaques";

test("o carrossel mostra as fotos e o último banner convida a publicar", async () => {
  const aoPublicar = jest.fn();
  await render(<CarrosselDestaques resumo="2 itens abertos agora." aoPublicar={aoPublicar} />);

  expect(screen.getByLabelText("Perdeu algo em Brusque?")).toBeTruthy();
  expect(screen.getByText("2 itens abertos agora.")).toBeTruthy();

  await fireEvent.press(screen.getByLabelText("Ajude o bairro"));

  expect(aoPublicar).toHaveBeenCalledTimes(1);
});

test("os outros banners são só informativos", async () => {
  const aoPublicar = jest.fn();
  await render(<CarrosselDestaques resumo="" aoPublicar={aoPublicar} />);

  await fireEvent.press(screen.getByLabelText("Veja tudo no mapa"));

  expect(aoPublicar).not.toHaveBeenCalled();
});
