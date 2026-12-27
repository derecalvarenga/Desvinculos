/* DESVÍNCULOS — mapa interativo da jornada (Leaflet) */
(function () {
  "use strict";

  var el = document.getElementById("mapa");
  var lista = document.getElementById("lista-lugares");
  if (!el) return;

  var lugares = window.dvLugares ? window.dvLugares() : [];
  var esc = window.dvEsc, fmt = window.dvFmtData;

  /* aviso enquanto só houver lugares de exemplo */
  var aviso = document.getElementById("aviso-exemplo");
  if (aviso && lugares.length && lugares.every(function (l) { return l.exemplo; })) aviso.hidden = false;

  /* página de carimbos (funciona mesmo sem o mapa carregar) */
  if (lista) {
    var vagas = Math.max(0, (lugares.length < 4 ? 4 : Math.ceil((lugares.length + 1) / 4) * 4) - lugares.length);
    lista.innerHTML = lugares.map(function (l, i) {
      return '<li><button type="button" data-i="' + i + '" aria-label="Ver ' + esc(l.nome) + ' no mapa">' + window.dvCarimbo(l, i) +
        "<strong>" + esc(l.nome) + "</strong><span>" + esc(fmt(l.data)) + "</span></button></li>";
    }).join("") + new Array(vagas + 1).join('<li class="vaga-carimbo" aria-hidden="true"></li>');
  }

  if (typeof L === "undefined") {
    el.innerHTML = '<p class="mapa-aviso mono">O mapa não carregou. Confira a conexão com a internet e atualize a página.</p>';
    return;
  }

  var mapa = L.map(el, { scrollWheelZoom: false, worldCopyJump: true }).setView([30, 0], 2);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(mapa);
  mapa.once("click", function () { mapa.scrollWheelZoom.enable(); });

  function popup(l) {
    var foto = l.foto ? '<img src="' + esc(l.foto) + '" alt="' + esc(l.nome) + '" loading="lazy">' : "";
    var video = l.video ? '<p><a href="' + esc(l.video) + '" target="_blank" rel="noopener">Ver o vídeo deste lugar →</a></p>' : "";
    return '<div class="popup-data">' + esc(l.pais) + " · " + esc(fmt(l.data)) + (l.exemplo ? " · exemplo" : "") + "</div>" +
      "<h3>" + esc(l.nome) + (l.titulo ? ": " + esc(l.titulo) : "") + "</h3>" + foto + "<p>" + esc(l.historia) + "</p>" + video;
  }

  var marcadores = lugares.map(function (l, i) {
    var icone = L.divIcon({ className: "", html: '<div class="pino">' + (i + 1) + "</div>", iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -16] });
    return L.marker([l.lat, l.lng], { icon: icone, title: l.nome }).addTo(mapa).bindPopup(popup(l), { maxWidth: 300 });
  });

  if (lugares.length > 1) {
    L.polyline(lugares.map(function (l) { return [l.lat, l.lng]; }), { color: "#B65E3C", weight: 2.5, dashArray: "8 10" }).addTo(mapa);
  }
  if (lugares.length) {
    mapa.fitBounds(L.latLngBounds(lugares.map(function (l) { return [l.lat, l.lng]; })), { padding: [50, 50], maxZoom: 6 });
  }

  if (marcadores.length === 1) marcadores[0].openPopup();

  if (lista) {
    lista.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-i]");
      if (!b) return;
      var i = parseInt(b.getAttribute("data-i"), 10);
      mapa.flyTo([lugares[i].lat, lugares[i].lng], 7, { duration: 1.1 });
      marcadores[i].openPopup();
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
})();
