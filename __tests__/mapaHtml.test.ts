import { montarHtmlDoMapa } from "../src/utils/mapaHtml";

const base = { centro: { latitude: -27, longitude: -48 }, zoom: 13, interativo: true };

test("leva os marcadores para a página do mapa", () => {
  const html = montarHtmlDoMapa({
    ...base,
    marcadores: [
      { id: "7", titulo: "Chave", local: "Praça", cor: "#000", latitude: -27.1, longitude: -48.9 },
    ],
  });

  expect(html).toContain('"id":"7"');
  expect(html).toContain("tile.openstreetmap.org");
});

test("um título com código não escapa do bloco de dados", () => {
  const titulo = "</script><script>alert(1)</script>";
  const html = montarHtmlDoMapa({
    ...base,
    marcadores: [{ id: "1", titulo, local: "x", cor: "#000", latitude: 0, longitude: 0 }],
  });

  expect(html).not.toContain(titulo);
});
