import { api } from "../src/services/api";
import { apagarItem, marcarComoResolvido } from "../src/services/itens";

jest.mock("../src/services/api", () => ({
  api: { patch: jest.fn(), delete: jest.fn() },
}));

describe("serviço de itens", () => {
  test("marcarComoResolvido faz PATCH só com o status", async () => {
    await marcarComoResolvido("7");

    expect(api.patch).toHaveBeenCalledWith("/itens/7", { status: "resolvido" });
  });

  test("apagarItem faz DELETE no item certo", async () => {
    await apagarItem("7");

    expect(api.delete).toHaveBeenCalledWith("/itens/7");
  });

  test("repassa o erro quando a API falha", async () => {
    (api.delete as jest.Mock).mockRejectedValueOnce(new Error("sem rede"));

    await expect(apagarItem("7")).rejects.toThrow("sem rede");
  });
});
