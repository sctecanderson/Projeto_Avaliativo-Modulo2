import type { Coordenada } from "../types";

export type Marcador = Coordenada & {
  id: string;
  titulo: string;
  local: string;
  cor: string;
};

type OpcoesDoMapa = {
  centro: Coordenada;
  zoom: number;
  marcadores: Marcador[];
  // Falso no detalhe do anúncio: o mapa fica parado, só para mostrar o ponto.
  interativo: boolean;
};

const LEAFLET = "https://unpkg.com/leaflet@1.9.4/dist/leaflet";

// Título e local são digitados por qualquer pessoa: trocar o "<" impede que um
// texto como "</script>" saia do bloco de dados.
function paraScript(dados: unknown): string {
  return JSON.stringify(dados).replace(/</g, "\\u003c");
}

// Página do mapa (OpenStreetMap + Leaflet) exibida dentro de um WebView.
// Não precisa de chave nem de cadastro. Tocar no balão de um marcador envia o
// id do anúncio de volta para o app.
export function montarHtmlDoMapa(opcoes: OpcoesDoMapa): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<link rel="stylesheet" href="${LEAFLET}.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="">
<script src="${LEAFLET}.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
<style>
html, body, #mapa { height: 100%; margin: 0; font-family: sans-serif; }
#aviso { padding: 16px; text-align: center; }
.balao { cursor: pointer; }
.balao strong { display: block; }
</style>
</head>
<body>
<div id="mapa"></div>
<script>
var dados = ${paraScript(opcoes)};

if (!window.L) {
  document.getElementById("mapa").innerHTML = '<p id="aviso">Mapa indisponível sem internet.</p>';
} else {
  var livre = dados.interativo;
  var mapa = L.map("mapa", {
    zoomControl: false,
    dragging: livre,
    touchZoom: livre,
    doubleClickZoom: livre,
    scrollWheelZoom: livre,
    boxZoom: livre,
    keyboard: livre
  }).setView([dados.centro.latitude, dados.centro.longitude], dados.zoom);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(mapa);

  dados.marcadores.forEach(function (marcador) {
    var ponto = L.circleMarker([marcador.latitude, marcador.longitude], {
      radius: 11,
      color: "#ffffff",
      weight: 3,
      fillColor: marcador.cor,
      fillOpacity: 1,
      interactive: livre
    }).addTo(mapa);

    var balao = document.createElement("div");
    balao.className = "balao";
    var titulo = document.createElement("strong");
    titulo.textContent = marcador.titulo;
    var local = document.createElement("span");
    local.textContent = marcador.local;
    balao.appendChild(titulo);
    balao.appendChild(local);
    balao.onclick = function () {
      if (window.ReactNativeWebView) {
        window.ReactNativeWebView.postMessage(marcador.id);
      }
    };
    ponto.bindPopup(balao);
  });
}
</script>
</body>
</html>`;
}
