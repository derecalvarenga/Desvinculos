/* DESVÍNCULOS — camiseta das coordenadas. Preços, cores e tamanhos vêm de "camisetas", em dados.js */
(function () {
  "use strict";
  var D = window.DESVINCULOS || {}, C = D.camisetas, $ = function (i) { return document.getElementById(i); };
  var form = $("cam");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function chave(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }

  var cidades = (window.CIDADES || "").split("\n").map(function (l) {
    var p = l.split("|");
    return { nome: p[0], onde: p[1], lat: +p[2], lng: +p[3], k: chave(p[0]), kk: chave(p[0] + " " + p[1]) };
  });

  function procurar(t) {
    var k = chave(t), a = [], b = [];
    if (k.length < 2) return [];
    for (var i = 0; i < cidades.length && a.length < 6; i++) {
      if (cidades[i].kk.indexOf(k) === 0) a.push(cidades[i]);
      else if (b.length < 6 && (" " + cidades[i].kk).indexOf(" " + k) > 0) b.push(cidades[i]);
    }
    a.sort(function (x, y) { return (y.k === k) - (x.k === k); });
    return a.concat(b).slice(0, 6);
  }

  /* aceita "41.1496, -8.6110", "41,1496, -8,6110", "23.5° S 46.6° W" e link comprido do Google Maps */
  function lerPonto(t) {
    var m = t.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/) || t.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) ||
      t.match(/[?&](?:q|query|ll)=(-?\d+\.\d+)(?:,|%2C)\s*(-?\d+\.\d+)/i), la, ln;
    if (!m && /https?:/i.test(t)) return null;
    if (!m) {
      m = t.trim().match(/^\(?\s*([-−]?\d{1,3}(?:[.,]\d+)?)\s*°?\s*([NS])?\s*[,;\s]\s*([-−]?\d{1,3}(?:[.,]\d+)?)\s*°?\s*([EWLO])?\s*\)?$/i);
      if (!m) return null;
      la = parseFloat(m[1].replace("−", "-").replace(",", ".")); ln = parseFloat(m[3].replace("−", "-").replace(",", "."));
      if (/s/i.test(m[2] || "")) la = -Math.abs(la);
      if (/[wo]/i.test(m[4] || "")) ln = -Math.abs(ln);
    } else { la = +m[1]; ln = +m[2]; }
    return Math.abs(la) <= 90 && Math.abs(ln) <= 180 ? { nome: "", lat: la, lng: ln } : null;
  }

  function grau(v, p, n) { return Math.abs(v).toFixed(4) + "° " + (v < 0 ? n : p); }
  function coord(l) { return grau(l.lat, "N", "S") + "  " + grau(l.lng, "E", "W"); }

  function achar(nome, onde) { return cidades.filter(function (c) { return c.nome === nome && c.onde === onde; })[0] || null; }
  var est = { a: achar(C.exemplo[0][0], C.exemplo[0][1]), b: achar(C.exemplo[1][0], C.exemplo[1][1]) };

  /* cores e tamanhos */
  $("cores").innerHTML = C.cores.map(function (c, i) {
    return '<label><input type="radio" name="cor" value="' + i + '"' + (i ? "" : " checked") + ' aria-label="' + esc(c.nome) + '"><span style="background:' + esc(c.pano) + '"></span></label>';
  }).join("");
  $("tamanhos").innerHTML = C.tamanhos.map(function (t) {
    return '<label><input type="radio" name="tam" value="' + esc(t) + '"' + (t === "M" ? " checked" : "") + "><span>" + esc(t) + "</span></label>";
  }).join("");
  function val(n) { var e = form.querySelector('input[name="' + n + '"]:checked'); return e ? e.value : ""; }

  /* a estampa: devolve o desenho e a altura, com centro em x = 0 */
  function arte(dois, tinta) {
    var y = 0, s = "", nomes = $("nomes").checked;
    function linha(t, tam, peso) {
      y += tam;
      s += '<text x="0" y="' + y + '" text-anchor="middle" font-family="Space Mono, Courier New, monospace" font-size="' + tam + '" font-weight="' + (peso || 400) + '" fill="' + tinta + '" xml:space="preserve">' + esc(t) + "</text>";
      y += 7;
    }
    function lugar(l) {
      if (nomes && l && l.nome) linha(l.nome, 17, 700);
      linha(l ? coord(l) : "00.0000° N  00.0000° E", 17);
    }
    lugar(est.a);
    if (dois) {
      /* o traço que se solta: o vínculo entre um lugar e o outro */
      y += 13;
      s += '<path d="M-64 ' + (y + 3) + "H-7M7 " + (y - 3) + 'H64" stroke="' + tinta + '" stroke-width="2.4" fill="none"/>';
      y += 13;
      lugar(est.b);
    }
    var x = $("extra").value.trim();
    if (x) { y += 9; linha(x, 15); }
    return { s: s, h: y - 7 };
  }

  var CORPO = "M352 92C392 128 508 128 548 92C600 106 650 122 690 142C738 168 766 214 786 262L850 412C812 436 770 452 724 462L686 366C682 440 686 720 694 896C620 916 280 916 206 896C214 720 218 440 214 366L176 462C130 452 88 436 50 412L114 262C134 214 162 168 210 142C250 122 300 106 352 92Z";

  function desenhar() {
    var dois = val("tipo") === "2", cor = C.cores[+val("cor") || 0], a = arte(dois, cor.tinta), claro = cor.claro;
    $("campo-b").hidden = !dois;
    $("rot-a").textContent = dois ? "De onde você saiu" : "O seu lugar";
    $("nome-cor").textContent = cor.nome;
    var descr = "Camiseta " + cor.nome + " com " + (est.a ? coord(est.a) : "coordenadas") + (dois && est.b ? " e " + coord(est.b) : "");
    $("peca").innerHTML = '<svg viewBox="30 60 840 880" role="img" aria-label="' + esc(descr) + '"><defs>' +
      '<clipPath id="cp"><path d="' + CORPO + '"/></clipPath>' +
      '<filter id="bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="13"/></filter></defs>' +
      '<path d="' + CORPO + '" fill="#000" fill-opacity=".22" filter="url(#bl)" transform="translate(0 14)"/>' +
      '<path d="M352 92C400 78 500 78 548 92C508 130 392 130 352 92Z" fill="' + cor.gola + '"/><path d="' + CORPO + '" fill="' + cor.pano + '"/>' +
      '<g clip-path="url(#cp)"><g filter="url(#bl)" fill="none" stroke-linecap="round" stroke-width="20">' +
      '<path d="M214 372C232 330 236 270 222 200M686 372C668 330 664 270 678 200M220 400C260 450 300 470 350 480M680 400C640 450 610 470 560 480M250 890C262 780 240 700 256 600M640 890C622 800 652 690 636 580M420 900C408 840 430 790 416 730" stroke="#000" stroke-opacity="' + (claro ? 0.13 : 0.4) + '"/>' +
      '<path d="M290 890C304 780 284 690 300 590M596 890C584 800 606 700 594 600M120 330C140 280 160 240 190 210M780 330C760 280 740 240 710 210" stroke="#fff" stroke-opacity="' + (claro ? 0.35 : 0.08) + '"/></g></g>' +
      '<path d="M352 92C392 128 508 128 548 92L566 97C516 154 384 154 334 97Z" fill="' + cor.gola + '"/>' +
      '<path d="M334 97C384 154 516 154 566 97M214 366C208 290 210 210 224 138M686 366C692 290 690 210 676 138M56 400C94 422 134 436 180 447M844 400C806 422 766 436 720 447M207 880C280 900 620 900 693 880" fill="none" stroke="#000" stroke-opacity="' + (claro ? 0.16 : 0.4) + '" stroke-width="2"/>' +
      '<g transform="translate(450 236)">' + a.s + "</g></svg>";
    var alt = Math.max(118, a.h + 52);
    $("perto").innerHTML = '<svg viewBox="-190 0 380 ' + alt + '" aria-hidden="true" style="background:' + cor.pano + '"><g transform="translate(0 ' + (alt - a.h) / 2 + ')">' + a.s + "</g></svg>";
    pedido(dois, cor);
  }

  function mapa(l) { return "https://www.google.com/maps?q=" + l.lat.toFixed(6) + "," + l.lng.toFixed(6); }

  function pedido(dois, cor) {
    var ok = est.a && (!dois || est.b), extra = $("extra").value.trim();
    $("preco").textContent = (dois ? C.precoDois : C.precoUm) || "Preço a definir";
    var linhas = ["Oi, Derec. Quero uma camiseta das coordenadas.", ""];
    [est.a, dois ? est.b : null].forEach(function (l) {
      if (l) linhas.push((l.nome ? l.nome + (l.onde ? ", " + l.onde : "") + ": " : "") + coord(l), "Mapa: " + mapa(l));
    });
    linhas.push("Mostrar o nome: " + ($("nomes").checked ? "sim" : "não"));
    if (extra) linhas.push("Embaixo: " + extra);
    linhas.push("Cor: " + cor.nome, "Tamanho: " + val("tam"), "", "Cidade e estado para entrega:", "");
    var b = $("pedir");
    b.href = ok ? "mailto:" + D.contato + "?subject=" + encodeURIComponent("Camiseta das coordenadas") + "&body=" + encodeURIComponent(linhas.join("\n")) : "#";
    b.dataset.ok = ok ? "1" : "";
    $("aviso").textContent = "O botão abre um e-mail para " + D.contato + " com a sua escolha já escrita. Nada é cobrado agora.";
  }

  function diz(q, l, erro) {
    var e = $("diz-" + q);
    e.className = "diz" + (erro ? " erro" : "");
    e.innerHTML = l ? esc(coord(l)) + ' · <a href="' + mapa(l) + '" target="_blank" rel="noopener">conferir no mapa</a>' : esc(erro || "");
  }

  ["a", "b"].forEach(function (q) {
    var inp = $("lugar-" + q), sug = $("sug-" + q), lista = [];
    function usar(l) { est[q] = l; sug.innerHTML = ""; lista = []; if (l && l.nome) inp.value = l.nome + ", " + l.onde; diz(q, l); desenhar(); }
    if (est[q]) usar(est[q]);
    inp.addEventListener("focus", function () { inp.select(); });
    inp.addEventListener("input", function () {
      var p = lerPonto(inp.value);
      if (p) return usar(p);
      est[q] = null; lista = procurar(inp.value);
      sug.innerHTML = lista.map(function (c, i) { return '<button type="button" data-i="' + i + '">' + esc(c.nome) + " <small>" + esc(c.onde) + "</small></button>"; }).join("");
      var t = inp.value.trim();
      diz(q, null, /https?:/i.test(t) ? "Desse link eu não consigo ler o ponto. Copie os números que aparecem no Google Maps." :
        t.length > 2 && !lista.length ? "Não achei esse lugar. Tente a cidade mais perto ou cole a coordenada." : "");
      desenhar();
    });
    sug.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { usar(lista[+b.dataset.i]); inp.focus({ preventScroll: true }); } });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); if (lista[0]) usar(lista[0]); }
      if (e.key === "Escape") sug.innerHTML = "";
    });
  });

  form.addEventListener("change", desenhar);
  $("extra").addEventListener("input", desenhar);
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  $("pedir").addEventListener("click", function (e) {
    if (this.dataset.ok) return;
    e.preventDefault();
    var q = est.a ? "b" : "a";
    diz(q, null, "Escolha um lugar da lista ou cole a coordenada.");
    $("lugar-" + q).focus();
  });
  desenhar();
})();
