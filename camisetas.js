/* DESVÍNCULOS — camisetas por país. Preço, cores, tamanhos e modelos: "camisetas", em dados.js.
   Estampas: maravilhas.js. Duas estampas com o mesmo país viram uma escolha na página dele. */
(function () {
  "use strict";
  var D = window.DESVINCULOS || {}, C = D.camisetas, M = window.MARAVILHAS || [], el = document.getElementById("cam");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function grau(v, p, n) { return Math.abs(v).toFixed(4) + "° " + (v < 0 ? n : p); }
  function coord(m) { return grau(m.lat, "N", "S") + "  " + grau(m.lng, "E", "W"); }
  function mapa(m) { return "https://www.google.com/maps?q=" + m.lat + "," + m.lng; }

  var CORPO = "M352 92C392 128 508 128 548 92C600 106 650 122 690 142C738 168 766 214 786 262L850 412C812 436 770 452 724 462L686 366C682 440 686 720 694 896C620 916 280 916 206 896C214 720 218 440 214 366L176 462C130 452 88 436 50 412L114 262C134 214 162 168 210 142C250 122 300 106 352 92Z";

  var conta = 0;
  function camisa(m, cor) {
    var id = "c" + (++conta), claro = cor.claro, t = coord(m);
    return '<svg viewBox="30 60 840 880" role="img" aria-label="Camiseta ' + esc(cor.nome) + " com " + esc(m.nome) + '"><defs>' +
      '<clipPath id="' + id + 'p"><path d="' + CORPO + '"/></clipPath>' +
      '<filter id="' + id + 'b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="13"/></filter></defs>' +
      '<path d="' + CORPO + '" fill="#000" fill-opacity=".22" filter="url(#' + id + 'b)" transform="translate(0 14)"/>' +
      '<path d="M352 92C400 78 500 78 548 92C508 130 392 130 352 92Z" fill="' + cor.gola + '"/><path d="' + CORPO + '" fill="' + cor.pano + '"/>' +
      '<g clip-path="url(#' + id + 'p)"><g filter="url(#' + id + 'b)" fill="none" stroke-linecap="round" stroke-width="20">' +
      '<path d="M214 372C232 330 236 270 222 200M686 372C668 330 664 270 678 200M220 400C260 450 300 470 350 480M680 400C640 450 610 470 560 480M250 890C262 780 240 700 256 600M640 890C622 800 652 690 636 580M420 900C408 840 430 790 416 730" stroke="#000" stroke-opacity="' + (claro ? 0.13 : 0.4) + '"/>' +
      '<path d="M290 890C304 780 284 690 300 590M596 890C584 800 606 700 594 600M120 330C140 280 160 240 190 210M780 330C760 280 740 240 710 210" stroke="#fff" stroke-opacity="' + (claro ? 0.35 : 0.08) + '"/></g></g>' +
      '<path d="M352 92C392 128 508 128 548 92L566 97C516 154 384 154 334 97Z" fill="' + cor.gola + '"/>' +
      '<path d="M334 97C384 154 516 154 566 97M214 366C208 290 210 210 224 138M686 366C692 290 690 210 676 138M56 400C94 422 134 436 180 447M844 400C806 422 766 436 720 447M207 880C280 900 620 900 693 880" fill="none" stroke="#000" stroke-opacity="' + (claro ? 0.16 : 0.4) + '" stroke-width="2"/>' +
      '<g transform="translate(450 240)" fill="' + cor.tinta + '"><path transform="translate(-140 0) scale(1.4)" fill-rule="evenodd" d="' + m.d + '"/>' +
      '<text x="0" y="262" text-anchor="middle" font-family="Barlow, Arial, sans-serif" font-weight="500" font-size="22" textLength="' + Math.round(t.length * 13.2) + '" xml:space="preserve">' + esc(t) + "</text></g></svg>";
  }

  /* cada país abre na mesma cor em que aparece na vitrine */
  function corDe(id) {
    var ids = M.map(function (m) { return m.id; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
    return ids.indexOf(id) % C.cores.length;
  }
  function doPais(id) { return M.filter(function (m) { return m.id === id; }); }

  /* todos os países */
  function vitrine() {
    var vistos = {};
    el.innerHTML = "<h1>Uma camiseta por país</h1>" +
      '<p class="cam-frase">O cartão-postal e a coordenada exata dele. Quem já foi reconhece na hora.</p><ul class="vitrine">' +
      M.filter(function (m) { return vistos[m.id] ? false : (vistos[m.id] = true); }).map(function (m) {
        return '<li><a href="#' + m.id + '"><span class="fundo">' + camisa(m, C.cores[corDe(m.id)]) + "</span><b>" + esc(m.pais) + "</b>" +
          esc(doPais(m.id).map(function (x) { return x.nome; }).join(", ")) + "</a></li>";
      }).join("") + "</ul>";
    document.title = "Camisetas · Desvínculos";
  }

  function fila(nome, itens, classe, marcada) {
    return '<div class="fila ' + (classe || "") + '">' + itens.map(function (t, i) {
      return '<label><input type="radio" name="' + nome + '" value="' + i + '"' + (i === (marcada || 0) ? " checked" : "") + (t[1] ? ' aria-label="' + esc(t[1]) + '"' : "") + ">" + t[0] + "</label>";
    }).join("") + "</div>";
  }

  /* a camisa de um país */
  function camisaDoPais(id) {
    var ms = doPais(id), txt = function (t) { return ["<span>" + esc(t) + "</span>"]; };
    el.innerHTML = '<a class="voltar" href="#todas">Ver todos os países</a><form class="cam-grade"><div id="peca"></div><div class="cam-opcoes">' +
      "<h1>Camiseta " + esc(C.paises[id] || ms[0].pais) + '</h1><p class="onde" id="onde"></p>' +
      (ms.length > 1 ? "<fieldset><legend>Estampa</legend>" + fila("estampa", ms.map(function (m) {
        return ['<span><svg viewBox="0 0 200 160" aria-hidden="true"><path fill-rule="evenodd" d="' + m.d + '"/></svg>' + esc(m.nome) + "</span>"];
      }), "estampas") + "</fieldset>" : "") +
      '<fieldset><legend>Cor: <span id="nome-cor"></span></legend>' + fila("cor", C.cores.map(function (c) { return ['<span style="background:' + esc(c.pano) + '"></span>', c.nome]; }), "cores", corDe(id)) + "</fieldset>" +
      "<fieldset><legend>Modelo</legend>" + fila("modelo", C.modelos.map(txt)) + "</fieldset>" +
      "<fieldset><legend>Tamanho</legend>" + fila("tamanho", C.tamanhos.map(txt)) + "</fieldset>" +
      '<div class="compra"><span class="preco">' + esc(C.preco || "Preço a definir") + '</span><a class="botao" id="pedir" href="#">Quero essa</a></div>' +
      '<p class="nota-preco">O botão abre um e-mail para ' + esc(D.contato) + " com a sua escolha já escrita. Nada é cobrado agora.</p></div></form>";
    var form = el.querySelector("form");
    function val(n) { var e = form.querySelector('input[name="' + n + '"]:checked'); return e ? +e.value : 0; }
    function mudar() {
      var m = ms[val("estampa")], cor = C.cores[val("cor")];
      document.getElementById("peca").innerHTML = camisa(m, cor);
      document.getElementById("nome-cor").textContent = cor.nome;
      document.getElementById("onde").innerHTML = esc(m.nome) + "<br>" + esc(coord(m)) + ' · <a href="' + mapa(m) + '" target="_blank" rel="noopener">ver no mapa</a>';
      document.getElementById("pedir").href = "mailto:" + D.contato + "?subject=" + encodeURIComponent("Camiseta " + (C.paises[id] || m.pais)) + "&body=" + encodeURIComponent(
        ["Oi, Derec. Quero uma camiseta.", "", "País: " + m.pais, "Estampa: " + m.nome, "Cor: " + cor.nome, "Modelo: " + C.modelos[val("modelo")], "Tamanho: " + C.tamanhos[val("tamanho")], "", "Cidade e estado para entrega:", ""].join("\n"));
    }
    form.addEventListener("change", mudar);
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    mudar();
    document.title = "Camiseta " + (C.paises[id] || ms[0].pais) + " · Desvínculos";
  }

  function abrir() {
    var id = location.hash.slice(1);
    if (doPais(id).length) camisaDoPais(id); else vitrine();
  }
  window.addEventListener("hashchange", function () { abrir(); window.scrollTo(0, 0); });
  abrir();
})();
