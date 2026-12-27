/* DESVÍNCULOS — comportamento comum a todas as páginas */
(function () {
  "use strict";

  var D = window.DESVINCULOS || { lugares: [], diario: [], desvios: [], redes: {}, newsletter: {} };

  /* ---------- utilitários ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  window.dvEsc = esc;

  var MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  function fmtData(s) {
    if (!s) return "";
    var p = String(s).split("-");
    var texto = MESES[parseInt(p[1], 10) - 1] + " de " + p[0];
    return p[2] ? parseInt(p[2], 10) + " de " + texto : texto;
  }
  window.dvFmtData = fmtData;

  function haversine(a, b) {
    var R = 6371, r = Math.PI / 180;
    var dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  }

  function lugaresOrdenados() {
    return (D.lugares || []).slice().sort(function (a, b) { return String(a.data).localeCompare(String(b.data)); });
  }
  window.dvLugares = lugaresOrdenados;

  function estatisticas() {
    var l = lugaresOrdenados(), km = 0, paises = {};
    for (var i = 0; i < l.length; i++) {
      if (i > 0) km += haversine(l[i - 1], l[i]);
      if (l[i].pais) paises[l[i].pais] = true;
    }
    return { km: Math.round(km), lugares: l.length, paises: Object.keys(paises).length, terra: (km / 40075) * 100 };
  }

  var reduzir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function animarNumero(el, alvo, formato) {
    if (reduzir || alvo === 0) { el.textContent = formato(alvo); return; }
    var inicio = null, dur = 1400;
    function passo(t) {
      if (inicio === null) inicio = t;
      var p = Math.min((t - inicio) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = formato(alvo * e);
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  function preencherEstatisticas() {
    var s = estatisticas();
    var inteiro = function (v) { return Math.round(v).toLocaleString("pt-BR"); };
    var decimal = function (v) { return v.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "%"; };
    document.querySelectorAll("[data-stat]").forEach(function (el) {
      var k = el.getAttribute("data-stat");
      if (k === "km") animarNumero(el, s.km, inteiro);
      else if (k === "lugares") animarNumero(el, s.lugares, inteiro);
      else if (k === "paises") animarNumero(el, s.paises, inteiro);
      else if (k === "terra") animarNumero(el, s.terra, decimal);
      /* singular quando só há um: "1 lugar", "1 país" */
      var rotulo = el.nextElementSibling;
      if (rotulo && k === "lugares") rotulo.textContent = s.lugares === 1 ? "lugar" : "lugares";
      if (rotulo && k === "paises") rotulo.textContent = s.paises === 1 ? "país" : "países";
    });
  }

  /* ---------- topo e rodapé ---------- */
  var PAGINAS = [
    ["inicio", "index.html", "Início"],
    ["jornada", "jornada.html", "A jornada"],
    ["diario", "diario.html", "Diário"],
    ["desvios", "desvios.html", "Desvios"],
    ["quem-sou", "quem-sou.html", "Quem sou"]
  ];

  function montarTopo() {
    var el = document.getElementById("topo");
    if (!el) return;
    var atual = document.body.getAttribute("data-pagina");
    var links = PAGINAS.map(function (p) {
      return '<a href="' + p[1] + '"' + (p[0] === atual ? ' aria-current="page"' : "") + ">" + p[2] + "</a>";
    }).join("");
    el.innerHTML =
      '<div class="wrap">' +
      '<a class="marca" href="index.html" aria-label="Desvínculos, página inicial"><span class="des">Des</span>vínculos</a>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>' +
      '<nav class="menu" id="menu" aria-label="Principal">' + links + "</nav>" +
      "</div>";
    var btn = el.querySelector(".menu-btn"), menu = el.querySelector(".menu");
    btn.addEventListener("click", function () {
      var aberto = menu.classList.toggle("aberto");
      btn.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
  }

  function montarRodape() {
    var el = document.getElementById("rodape");
    if (!el) return;
    var r = D.redes || {};
    function rede(nome, url) {
      return url
        ? '<li><a href="' + esc(url) + '" target="_blank" rel="noopener">' + nome + "</a></li>"
        : '<li class="em-breve">' + nome + " (em breve)</li>";
    }
    var navLinks = PAGINAS.map(function (p) { return '<li><a href="' + p[1] + '">' + p[2] + "</a></li>"; }).join("");
    el.innerHTML =
      '<div class="wrap">' +
      '<div class="rodape-grade">' +
      '<div id="newsletter"><h2>Quer receber uma carta?</h2>' +
      "<p>De vez em quando eu escrevo sobre lugares e coisas que talvez não apareçam nas redes.</p>" +
      '<form class="news" id="form-news" method="post" novalidate>' +
      '<label class="pular" for="email-news">E-mail</label>' +
      '<input type="email" id="email-news" name="EMAIL" placeholder="seu e-mail" autocomplete="email" required>' +
      '<input type="text" name="email_address_check" value="" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">' +
      '<input type="hidden" name="locale" value="pt">' +
      '<button class="botao" type="submit">Pode mandar</button>' +
      "</form>" +
      '<p class="news-msg" id="news-msg" role="status"></p></div>' +
      "<div><h3>No site</h3><ul>" + navLinks + "</ul></div>" +
      "<div><h3>Nas redes</h3><ul>" +
      rede("YouTube", r.youtube) + rede("Instagram", r.instagram) + rede("TikTok", r.tiktok) + rede("Facebook", r.facebook) + rede("X", r.x) +
      "</ul></div>" +
      "</div>" +
      '<div class="mrz" aria-hidden="true">P&lt;DESVINCULOS&lt;&lt;ALVARENGA&lt;DEREC&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br>' +
      "SEMFRONTEIRAS&lt;&lt;0000000&lt;&lt;LIVRE&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</div>" +
      '<p class="copia mono">© ' + new Date().getFullYear() + " Desvínculos · Derec Alvarenga</p>" +
      "</div>";

    var form = document.getElementById("form-news"), msg = document.getElementById("news-msg");
    var action = (D.newsletter && D.newsletter.action) || "";
    if (action) form.setAttribute("action", action);
    form.addEventListener("submit", function (e) {
      var email = form.elements.EMAIL.value.trim();
      if (!/^\S+@\S+\.\S+$/.test(email)) { e.preventDefault(); msg.textContent = "Confere o e-mail, parece que faltou algo."; return; }
      if (!action) { e.preventDefault(); msg.textContent = "A newsletter ainda não está aberta. Volte em breve."; }
    });
  }

  /* ---------- Diário ---------- */
  function montarDiario() {
    var lista = document.getElementById("lista-diario");
    if (!lista) return;
    var itens = (D.diario || []).slice().sort(function (a, b) { return String(b.data).localeCompare(String(a.data)); });
    var filtros = document.getElementById("filtros-diario");
    var tags = [];
    itens.forEach(function (i) { (i.tags || []).forEach(function (t) { if (tags.indexOf(t) < 0) tags.push(t); }); });
    var ativo = "";

    function desenhar() {
      var vistos = itens.filter(function (i) { return !ativo || (i.tags || []).indexOf(ativo) >= 0; });
      if (!vistos.length) { lista.innerHTML = "<p>Ainda não escrevi nada aqui.</p>"; return; }
      lista.innerHTML = vistos.map(function (i) {
        var corpo = (i.texto || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
        var etiquetas = (i.tags || []).map(function (t) { return '<span class="etiqueta">' + esc(t) + "</span>"; }).join(" ");
        return '<article class="entrada">' +
          '<div class="meta mono"><span>' + esc(fmtData(i.data)) + "</span>" + etiquetas +
          (i.exemplo ? ' <span class="etiqueta exemplo">exemplo</span>' : "") + "</div>" +
          "<h2>" + esc(i.titulo) + "</h2>" +
          '<p class="resumo">' + esc(i.resumo) + "</p>" +
          "<details><summary>Ler o texto</summary><div class=\"corpo\">" + corpo + "</div></details>" +
          "</article>";
      }).join("");
    }

    if (filtros && tags.length > 1) {
      var todos = [""].concat(tags);
      filtros.innerHTML = todos.map(function (t) {
        return '<button type="button" class="filtro" data-tag="' + esc(t) + '" aria-pressed="' + (t === "" ? "true" : "false") + '">' + (t === "" ? "Tudo" : esc(t)) + "</button>";
      }).join("");
      filtros.addEventListener("click", function (e) {
        var b = e.target.closest(".filtro");
        if (!b) return;
        ativo = b.getAttribute("data-tag");
        filtros.querySelectorAll(".filtro").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        desenhar();
      });
    }
    desenhar();
  }

  /* ---------- Desvios ---------- */
  function montarDesvios() {
    var grade = document.getElementById("grade-desvios");
    if (!grade) return;
    var filtros = document.getElementById("filtros-desvios");
    var itens = D.desvios || [];
    var NOMES = { frase: "Frases", nota: "Notas", foto: "Fotos", audio: "Áudios" };
    var ativo = "";

    function cartao(d) {
      var ex = d.exemplo ? '<span class="etiqueta exemplo">exemplo</span> ' : "";
      var data = d.data ? '<span class="data mono">' + ex + esc(fmtData(d.data)) + "</span>" : "";
      if (d.tipo === "frase") return '<div class="desvio frase"><blockquote>' + esc(d.texto) + data + "</blockquote></div>";
      if (d.tipo === "nota") return '<div class="desvio nota"><div class="bilhete">' + esc(d.texto) + data + "</div></div>";
      if (d.tipo === "foto") {
        var img = d.src ? '<img src="' + esc(d.src) + '" alt="' + esc(d.legenda || "Fotografia do Desvínculos") + '" loading="lazy">'
          : '<div class="vaga mono">a sua foto entra aqui<br>(veja dados.js)</div>';
        return '<figure class="desvio foto">' + img + "<figcaption>" + esc(d.legenda) + data + "</figcaption></figure>";
      }
      if (d.tipo === "audio") {
        var player = d.src ? '<audio controls preload="none" src="' + esc(d.src) + '"></audio>'
          : '<p class="mono" style="margin:.6rem 0 0">o áudio entra aqui</p>';
        return '<div class="desvio audio"><div class="cartao"><strong>' + esc(d.legenda) + "</strong>" + player + data + "</div></div>";
      }
      return "";
    }

    function desenhar() {
      var v = itens.filter(function (d) { return !ativo || d.tipo === ativo; });
      grade.innerHTML = v.length ? v.map(cartao).join("") : "<p>Ainda não há desvios deste tipo.</p>";
    }

    if (filtros) {
      /* só mostra o filtro de um tipo que já tenha conteúdo */
      var tipos = [""].concat(Object.keys(NOMES).filter(function (t) { return itens.some(function (d) { return d.tipo === t; }); }));
      filtros.innerHTML = tipos.map(function (t) {
        return '<button type="button" class="filtro" data-tipo="' + t + '" aria-pressed="' + (t === "" ? "true" : "false") + '">' + (t === "" ? "Tudo" : NOMES[t]) + "</button>";
      }).join("");
      filtros.addEventListener("click", function (e) {
        var b = e.target.closest(".filtro");
        if (!b) return;
        ativo = b.getAttribute("data-tipo");
        filtros.querySelectorAll(".filtro").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        desenhar();
      });
    }
    desenhar();
  }

  /* ---------- arranque ---------- */
  montarTopo();
  montarRodape();
  preencherEstatisticas();
  montarDiario();
  montarDesvios();
})();
