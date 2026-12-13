import { fireEvent, render, screen } from "@testing-library/react-native";
import CarrosselDestaques from "../src/components/CarrosselDestaques";
import { montarDestaques } from "../src/utils/destaques";

test("o carrossel mostra os banners e o convite chama a publicação", async () => {
  const aoPublicar = jest.fn();
  await render(
    <CarrosselDestaques destaques={montarDestaques([])} aoPublicar={aoPublicar} />,
  );

  expect(screen.getByText("Movimento do bairro")).toBeTruthy();
  expect(screen.getByText("Dica de segurança")).toBeTruthy();

  await fireEvent.press(screen.getByText("+ Publicar agora"));

  expect(aoPublicar).toHaveBeenCalledTimes(1);
});
