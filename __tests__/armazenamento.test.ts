import { enviarFoto } from "../src/services/armazenamento";

const mockLer = jest.fn();
const mockUpload = jest.fn();

jest.mock("expo-file-system", () => ({
  File: jest.fn().mockImplementation((uri: string) => ({
    arrayBuffer: () => mockLer(uri),
  })),
}));

jest.mock("../src/services/supabase", () => ({
  supabase: {
    storage: {
      from: () => ({
        upload: (...args: unknown[]) => mockUpload(...args),
        getPublicUrl: (caminho: string) => ({ data: { publicUrl: `https://exemplo/${caminho}` } }),
      }),
    },
  },
}));

beforeEach(() => {
  mockLer.mockReset();
  mockUpload.mockReset().mockResolvedValue({ error: null });
});

test("envia o conteúdo do arquivo do celular", async () => {
  const conteudo = new ArrayBuffer(8);
  mockLer.mockResolvedValue(conteudo);

  const endereco = await enviarFoto("ana/avatar.jpg", "file:///foto.jpg");

  expect(mockLer).toHaveBeenCalledWith("file:///foto.jpg");
  expect(mockUpload).toHaveBeenCalledWith("ana/avatar.jpg", conteudo, expect.anything());
  expect(endereco).toContain("https://exemplo/ana/avatar.jpg?v=");
});

test("não envia nada quando a foto não pode ser lida", async () => {
  mockLer.mockRejectedValue(new Error("File not found"));

  await expect(enviarFoto("ana/avatar.jpg", "file:///sumiu.jpg")).rejects.toThrow();
  expect(mockUpload).not.toHaveBeenCalled();
});
