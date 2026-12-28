/* DESVÍNCULOS — camiseta das coordenadas. Preços, cores e tamanhos vêm de "camisetas", em dados.js */
(function () {
  "use strict";
  var D = window.DESVINCULOS || {}, C = D.camisetas, $ = function (i) { return document.getElementById(i); };
  var form = $("cam"), M = window.MARAVILHAS || [];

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
  /* o endereço camisetas#italia já abre no país */
  var ini = Math.max(0, M.map(function (m) { return m.id; }).indexOf(location.hash.slice(1)));
  $("paises-cam").innerHTML = M.map(function (m, i) {
    return '<label><input type="radio" name="pais" value="' + i + '"' + (i === ini ? " checked" : "") + '><span><svg viewBox="0 0 200 160" aria-hidden="true"><path fill-rule="evenodd" d="' + m.d + '"/></svg>' + esc(m.pais) + "</span></label>";
  }).join("");
  function val(n) { var e = form.querySelector('input[name="' + n + '"]:checked'); return e ? e.value : ""; }

  /* desenho do país, com largura w, centrado em x = 0 */
  function figura(m, w, y, tinta) { return '<path transform="translate(' + (-w / 2) + " " + y + ") scale(" + w / 200 + ')" fill="' + tinta + '" fill-rule="evenodd" d="' + m.d + '"/>'; }
  /* texto com largura fixa: fica igual em qualquer aparelho */
  function texto(t, x, y, tam, tinta, larg) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Barlow, Arial, sans-serif" font-weight="500" font-size="' + tam + '" textLength="' + larg + '" fill="' + tinta + '" xml:space="preserve">' + esc(t) + "</text>";
  }
  function largura(t, tam) { return Math.round(t.length * tam * 0.6); }
  function dados(l) { return l ? coord(l) : "00.0000° N  00.0000° E"; }
  function pais() { return val("tipo") === "p" ? M[+val("pais") || 0] : null; }
  /* um país: desenho, coordenada e, se quiser, nome e data. g = tamanho do desenho */
  function artePais(m, g, tinta) {
    var y = g * 0.8, f = g / 200, s = figura(m, g, 0, tinta), x = $("extra").value.trim();
    function linha(t, tam) { y += tam; s += texto(t, 0, y, tam, tinta, largura(t, tam)); y += 8 * f; }
    y += 12 * f;
    if ($("nomes").checked) linha(m.nome, 14 * f);
    /* pequena: coordenada em duas linhas, para dar para ler e imprimir */
    if (g < 150) coord(m).split("  ").forEach(function (t) { linha(t, 19 * f); });
    else linha(coord(m), 13 * f);
    if (x) linha(x, 12 * f);
    return { s: s, h: y - 8 * f };
  }
  function lugares(dois) { return dois ? [est.a, est.b] : [est.a]; }

  /* estampa do peito, e a versão ampliada das duas */
  function arte(dois, tinta) {
    var y = 0, s = "", nomes = $("nomes").checked, x = $("extra").value.trim();
    function linha(t, tam) { y += tam; s += texto(t, 0, y, tam, tinta, largura(t, tam)); y += 7; }
    lugares(dois).forEach(function (l, i) {
      if (i) { s += '<path d="M-64 ' + (y + 11) + "H-7M7 " + (y + 5) + 'H64" stroke="' + tinta + '" stroke-width="2" fill="none"/>'; y += 22; }
      if (nomes && l && l.nome) linha(l.nome, 17);
      linha(dados(l), 18);
    });
    if (x) { y += 7; linha(x, 15); }
    return { s: s, h: y - 7 };
  }

  /* estampa das costas: coordenadas na vertical, montanha embaixo */
  function costas(dois, tinta) {
    var nomes = $("nomes").checked, x = $("extra").value.trim(), ini = 218, fim = 742, vao = 74;
    var ts = lugares(dois).map(function (l) { return (nomes && l && l.nome ? l.nome.toUpperCase() + "   " : "") + dados(l); });
    var n = ts.join("").length, tam = Math.min(21, (fim - ini - (ts.length - 1) * vao - 60) / (n * 0.6));
    var tot = ts.reduce(function (t, k) { return t + largura(k, tam); }, 0) + (ts.length - 1) * vao, p = (ini + fim - tot) / 2;
    var traco = function (de, ate, dx) { return '<path d="M' + dx + " " + de + "V" + ate + '" stroke="' + tinta + '" stroke-width="2.2"/>'; };
    var s = traco(ini - 58, p - 16, 0) + traco(p + tot + 16, fim + 8, 0);
    ts.forEach(function (t, i) {
      var w = largura(t, tam);
      s += '<g transform="translate(0 ' + (p + w / 2) + ') rotate(90)">' + texto(t, 0, tam * 0.35, tam, tinta, w) + "</g>";
      p += w;
      if (i < ts.length - 1) s += traco(p + 14, p + 34, -3) + traco(p + 40, p + 60, 3);
      p += vao;
    });
    s += '<path d="M-118 822L-84 803L-66 810L-34 781L-22 788L2 762L24 786L36 780L62 806L80 798L118 822M2 762L-8 782L-20 800M-34 781L-46 799M36 780L46 800" fill="none" stroke="' + tinta + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>';
    return s + (x ? texto(x, 0, 852, 17, tinta, largura(x, 17)) : "");
  }

  var CORPO = "M352 92C392 128 508 128 548 92C600 106 650 122 690 142C738 168 766 214 786 262L850 412C812 436 770 452 724 462L686 366C682 440 686 720 694 896C620 916 280 916 206 896C214 720 218 440 214 366L176 462C130 452 88 436 50 412L114 262C134 214 162 168 210 142C250 122 300 106 352 92Z";

  function desenhar() {
    var dois = val("tipo") === "2", m = pais(), atras = val("pos") === "costas", cor = C.cores[+val("cor") || 0], a = m ? artePais(m, 270, cor.tinta) : arte(dois, cor.tinta), claro = cor.claro;
    $("campo-pais").hidden = !m;
    $("nome-pais").textContent = m ? m.nome : "";
    $("campo-a").hidden = $("exato").hidden = !!m;
    $("campo-b").hidden = !dois;
    $("rot-a").textContent = dois ? "De onde você saiu" : "O seu lugar";
    $("nome-cor").textContent = cor.nome;
    var descr = "Camiseta " + cor.nome + " com " + (m ? m.nome + ", " + coord(m) : est.a ? coord(est.a) : "coordenadas") + (dois && est.b ? " e " + coord(est.b) : "");
    var gola = atras ? "C400 106 500 106 548 92" : "C392 128 508 128 548 92", corpo = CORPO.replace("C392 128 508 128 548 92", gola);
    $("peca").innerHTML = '<svg viewBox="30 60 840 880" role="img" aria-label="' + esc(descr) + '"><defs>' +
      '<clipPath id="cp"><path d="' + corpo + '"/></clipPath>' +
      '<filter id="bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="13"/></filter></defs>' +
      '<path d="' + corpo + '" fill="#000" fill-opacity=".22" filter="url(#bl)" transform="translate(0 14)"/>' +
      '<path d="M352 92C400 78 500 78 548 92C508 130 392 130 352 92Z" fill="' + cor.gola + '"/><path d="' + corpo + '" fill="' + cor.pano + '"/>' +
      '<g clip-path="url(#cp)"><g filter="url(#bl)" fill="none" stroke-linecap="round" stroke-width="20">' +
      '<path d="M214 372C232 330 236 270 222 200M686 372C668 330 664 270 678 200M220 400C260 450 300 470 350 480M680 400C640 450 610 470 560 480M250 890C262 780 240 700 256 600M640 890C622 800 652 690 636 580M420 900C408 840 430 790 416 730" stroke="#000" stroke-opacity="' + (claro ? 0.13 : 0.4) + '"/>' +
      '<path d="M290 890C304 780 284 690 300 590M596 890C584 800 606 700 594 600M120 330C140 280 160 240 190 210M780 330C760 280 740 240 710 210" stroke="#fff" stroke-opacity="' + (claro ? 0.35 : 0.08) + '"/></g></g>' +
      '<path d="M352 92' + gola + "L566 97" + (atras ? "C510 130 390 130 334 97" : "C516 154 384 154 334 97") + 'Z" fill="' + cor.gola + '"/>' +
      '<path d="M334 97' + (atras ? "C390 130 510 130 566 97" : "C384 154 516 154 566 97") + "M214 366C208 290 210 210 224 138M686 366C692 290 690 210 676 138M56 400C94 422 134 436 180 447M844 400C806 422 766 436 720 447M207 880C280 900 620 900 693 880" + '" fill="none" stroke="#000" stroke-opacity="' + (claro ? 0.16 : 0.4) + '" stroke-width="2"/>' +
      '<g transform="translate(' + (m && !atras ? "545 212" : "450 " + (m ? 236 : atras ? 0 : 222)) + ')">' + (m ? artePais(m, atras ? 290 : 104, cor.tinta).s : atras ? costas(dois, cor.tinta) : a.s) + "</g></svg>";
    var alt = Math.max(118, a.h + (m ? 60 : 52));
    $("perto").innerHTML = '<svg viewBox="' + (m ? "-300 0 600 " : "-190 0 380 ") + '' + alt + '" aria-hidden="true" style="background:' + cor.pano + '"><g transform="translate(0 ' + (alt - a.h) / 2 + ')">' + a.s + "</g></svg>";
    pedido(dois, cor);
  }

  function mapa(l) { return "https://www.google.com/maps?q=" + l.lat.toFixed(6) + "," + l.lng.toFixed(6); }

  function pedido(dois, cor) {
    var m = pais(), ok = m || est.a && (!dois || est.b), extra = $("extra").value.trim();
    $("preco").textContent = (m ? C.precoPais : dois ? C.precoDois : C.precoUm) || "Preço a definir";
    var linhas = ["Oi, Derec. Quero uma camiseta das coordenadas.", ""];
    (m ? [{ nome: m.nome, onde: m.pais, lat: m.lat, lng: m.lng }] : [est.a, dois ? est.b : null]).forEach(function (l) {
      if (l) linhas.push((l.nome ? l.nome + (l.onde ? ", " + l.onde : "") + ": " : "") + coord(l), "Mapa: " + mapa(l));
    });
    linhas.push("Estampa: " + (val("pos") === "costas" ? "nas costas" : "no peito"));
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

  if ((C.colecao || []).length) {
    $("colecao").hidden = false;
    $("modelos").innerHTML = C.colecao.map(function (m) { return '<figure><img src="' + esc(m[2]) + '" alt="' + esc(m[3]) + '" loading="lazy"><figcaption><b>' + esc(m[0]) + "</b>" + esc(m[1]) + "</figcaption></figure>"; }).join("");
  }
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
