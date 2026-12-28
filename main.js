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

  /* ---------- carimbo de passaporte: um por lugar, desenhado a partir dos dados ---------- */
  var CORES = ["#B65E3C", "#263B32", "#8A6414"];
  var GIROS = [-8, 5, -3, 9, -6, 3];
  function carimbo(l, i) {
    var cor = CORES[i % CORES.length], giro = GIROS[i % GIROS.length], id = "arco" + i + "-" + Math.random().toString(36).slice(2, 7);
    var nome = String(l.nome || "").toUpperCase(), pais = String(l.pais || "").toUpperCase();
    var p = String(l.data || "").split("-");
    var mes = p[1] ? MESES[parseInt(p[1], 10) - 1].slice(0, 3).toUpperCase() : "";
    var dia = p[2] ? parseInt(p[2], 10) + " " : "";
    function corpo(txt, largura, max) { return Math.min(max, largura / (Math.max(txt.length, 1) * 0.68)).toFixed(1); }
    var dentro;
    if (i % 3 === 1) {
      dentro = '<rect x="6" y="34" width="188" height="132" rx="8" stroke-width="5"/><rect x="15" y="43" width="170" height="114" rx="4" stroke-width="1.5"/>' +
        '<g class="tinta"><text x="100" y="88" font-size="' + corpo(nome, 156, 32) + '" font-weight="700">' + esc(nome) + '</text>' +
        '<text x="100" y="113" font-size="' + corpo(pais, 156, 15) + '">' + esc(pais) + '</text><text x="100" y="143" font-size="17" font-weight="700">' + dia + mes + " " + p[0] + "</text></g>";
    } else {
      dentro = '<circle cx="100" cy="100" r="93" stroke-width="5"/><circle cx="100" cy="100" r="60" stroke-width="1.5"/>' +
        '<path id="' + id + 'a" d="M30 100a70 70 0 0 1 140 0" stroke="none"/><path id="' + id + 'b" d="M15 100a85 85 0 0 0 170 0" stroke="none"/>' +
        '<g class="tinta"><text font-size="' + corpo(nome, 200, 24) + '" font-weight="700" letter-spacing="2"><textPath href="#' + id + 'a" startOffset="50%">' + esc(nome) + '</textPath></text>' +
        '<text font-size="' + corpo(pais, 200, 16) + '" letter-spacing="2"><textPath href="#' + id + 'b" startOffset="50%">' + esc(pais) + '</textPath></text>' +
        '<text x="100" y="101" font-size="32" font-weight="700">' + dia + mes + '</text><text x="100" y="126" font-size="19">' + esc(p[0]) + "</text></g>";
    }
    return '<svg class="selo" viewBox="0 0 200 200" aria-hidden="true" style="--cor:' + cor + ";--giro:" + giro + 'deg">' + dentro + "</svg>";
  }
  window.dvCarimbo = carimbo;

  function slug(d) { return "d-" + String(d.data || "") + "-" + String(d.titulo || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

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
    /* os números só aparecem a partir do segundo lugar: antes disso é tudo zero */
    ["numeros", "nota-km"].forEach(function (id) { var e = document.getElementById(id); if (e) e.hidden = s.lugares < 2; });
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
  /* "Morar em" entra no menu quando existir o primeiro guia */
  if ((D.guias || []).length) PAGINAS.splice(2, 0, ["morar-em", "morar-em.html", "Morar em"]);
  /* "Serviços" entra quando houver o primeiro serviço */
  if ((D.servicos || []).length) PAGINAS.push(["servicos", "servicos.html", "Serviços"]);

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
      '<p class="news-nota">Dá para sair quando quiser. <a href="privacidade.html">Como eu cuido do seu e-mail</a>.</p>' +
      '<p class="news-msg" id="news-msg" role="status"></p></div>' +
      "<div><h3>No site</h3><ul>" + navLinks + "</ul></div>" +
      "<div><h3>Nas redes</h3><ul>" +
      rede("YouTube", r.youtube) + rede("Instagram", r.instagram) + rede("TikTok", r.tiktok) + rede("Facebook", r.facebook) + rede("X", r.x) +
      "</ul></div>" +
      "</div>" +
      '<div class="mrz" aria-hidden="true">P&lt;DESVINCULOS&lt;&lt;ALVARENGA&lt;DEREC&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br>' +
      "SEMFRONTEIRAS&lt;&lt;0000000&lt;&lt;LIVRE&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</div>" +
      '<p class="copia mono">© ' + new Date().getFullYear() + " Desvínculos · Derec Alvarenga</p>" +
      '<p class="rodape-links">' + (D.contato ? '<a href="mailto:' + esc(D.contato) + '">' + esc(D.contato) + "</a>" : "") + '<a href="privacidade.html">Privacidade</a></p>' +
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

  /* ---------- Início: tudo sai do dados.js ---------- */
  function montarInicio() {
    var faixa = document.getElementById("faixa-lugar");
    if (!faixa) return;
    var l = lugaresOrdenados(), u = l[l.length - 1];
    if (!u) faixa.hidden = true;
    else faixa.innerHTML = '<div class="wrap faixa-grade"><div class="faixa-selo">' + carimbo(u, l.length - 1) + "</div>" +
      "<div><h2>" + esc(u.nome) + ", " + esc(u.pais) + "</h2>" + (u.titulo ? '<p class="faixa-titulo">' + esc(u.titulo) + "</p>" : "") +
      "<p>" + esc(u.historia) + '</p><p><a class="segue" href="jornada.html">Abrir o mapa</a></p></div>' +
      (l.length > 1 ? '<dl class="faixa-numeros"><div><dd data-stat="km">0</dd><dt>km percorridos</dt></div><div><dd data-stat="lugares">0</dd><dt>lugares</dt></div><div><dd data-stat="paises">0</dd><dt>países</dt></div></dl>' : "") + "</div>";

    var e = (D.diario || []).slice().sort(function (a, b) { return String(b.data).localeCompare(String(a.data)); })[0];
    if (e) {
      document.getElementById("inicio-diario").hidden = false;
      var t = e.texto || [];
      document.getElementById("ultima-entrada").innerHTML = '<article class="folha"><p class="folha-data">' + esc(fmtData(e.data)) + "</p><h3>" + esc(e.titulo) + "</h3>" +
        t.slice(0, 2).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
        '<p><a class="segue" href="diario.html#' + slug(e) + '">' + (t.length > 2 ? "Continuar lendo" : "Abrir o diário") + "</a></p></article>";
    }

    var fotos = (D.desvios || []).filter(function (d) { return d.tipo === "foto" && d.src; }).slice(0, 2);
    var falas = (D.desvios || []).filter(function (d) { return d.tipo === "frase"; }).slice(0, 1);
    if (fotos.length || falas.length) {
      document.getElementById("inicio-desvios").hidden = false;
      var pecas = fotos.map(cartaoDesvio);
      pecas.splice(1, 0, falas.map(cartaoDesvio).join(""));
      document.getElementById("ultimos-desvios").innerHTML = pecas.join("");
    }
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
      lista.innerHTML = vistos.map(function (i, n) {
        var corpo = (i.texto || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
        var etiquetas = (i.tags || []).map(function (t) { return '<span class="etiqueta">' + esc(t) + "</span>"; }).join(" ");
        return '<article class="entrada" id="' + slug(i) + '">' +
          '<div class="meta mono"><span>' + esc(fmtData(i.data)) + "</span>" + etiquetas +
          (i.exemplo ? ' <span class="etiqueta exemplo">exemplo</span>' : "") + "</div>" +
          '<h2><a href="#' + slug(i) + '">' + esc(i.titulo) + "</a></h2>" +
          '<p class="resumo">' + esc(i.resumo) + "</p>" +
          "<details" + (n === 0 || location.hash === "#" + slug(i) ? " open" : "") + "><summary>Ler o texto</summary><div class=\"corpo\">" + corpo + avisoPorTag(i.tags) + "</div></details>" +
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

  /* ---------- Morar em...: guias por país ---------- */
  function guiasDe(pais) {
    return (D.guias || []).filter(function (g) { return !pais || g.pais === pais; })
      .sort(function (a, b) { return String(b.data).localeCompare(String(a.data)); });
  }
  function listaGuias(guias) {
    return '<ul class="guias">' + guias.map(function (g) {
      return '<li><a href="' + esc(g.arquivo) + '"><strong>' + esc(g.titulo) + "</strong><span>" + esc(g.resumo) + '</span><span class="guia-data">' + esc(fmtData(g.data)) + "</span></a></li>";
    }).join("") + "</ul>";
  }

  /* aviso de um serviço ligado ao país (veja "avisos" em dados.js) */
  function avisoCamiseta(pais) {
    var c = D.camisetas, de = c && c.aberta && (c.paises || {})[pais];
    return de ? '<aside class="servico"><h2>A camiseta ' + esc(de) + '</h2><p>O cartão-postal do país, com a coordenada exata dele.</p><p><a class="botao" href="camisetas#' + esc(pais) + '">Ver a camiseta</a></p></aside>' : "";
  }
  function avisoDe(pais) {
    var a = (D.avisos || {})[pais];
    return avisoCamiseta(pais) + (a ? '<aside class="servico"><h2>' + esc(a.titulo) + "</h2><p>" + esc(a.texto) + '</p><p><a class="botao" href="' + esc(a.link) + '">' + esc(a.botao) + "</a></p></aside>" : "");
  }
  function avisoPorTag(tags) {
    var a = D.avisos || {}, p = Object.keys(a).filter(function (k) { return a[k].tag && (tags || []).indexOf(a[k].tag) >= 0; })[0];
    return p ? avisoDe(p) : "";
  }

  function montarServicos() {
    var el = document.getElementById("lista-servicos"), grupos = [];
    if (!el) return;
    (D.servicos || []).forEach(function (s) { if (grupos.indexOf(s.grupo || "") < 0) grupos.push(s.grupo || ""); });
    el.innerHTML = grupos.map(function (g) {
      return '<section class="tema"' + (g ? ' id="' + esc(g.toLowerCase().replace(/\s+/g, "-")) + '"' : "") + ">" + (g ? "<h2>" + esc(g) + "</h2>" : "") + '<ul class="guias">' +
        D.servicos.filter(function (s) { return (s.grupo || "") === g; }).map(function (s) {
          return '<li><a href="' + esc(s.link) + '"><strong>' + esc(s.nome) + "</strong><span>" + esc(s.frase) + "</span>" +
            [].concat(s.preco || []).map(function (p) { return "<span><b>" + esc(p) + "</b></span>"; }).join("") +
            (s.nota ? "<span>" + esc(s.nota) + "</span>" : "") +
            (s.parceiro ? '<span class="guia-data">Serviço de parceiro: ' + esc(s.parceiro) + "</span>" : "") + "</a></li>";
        }).join("") + "</ul></section>";
    }).join("");
  }

  function montarGuias() {
    /* morar-em.html: a lista de países */
    var paises = document.getElementById("lista-paises");
    if (paises) paises.innerHTML = '<ul class="paises">' + (D.paises || []).map(function (p) {
      var n = guiasDe(p.id).length;
      return '<li><a href="' + esc(p.arquivo) + '"><strong>' + esc(p.nome) + "</strong><span>" + (n ? n + (n === 1 ? " guia" : " guias") : "Ainda sem guias") + "</span></a></li>";
    }).join("") + "</ul>";

    /* página do país: guias separados por tema */
    var doPais = document.getElementById("guias-pais");
    if (doPais) {
      var guias = guiasDe(doPais.getAttribute("data-pais"));
      doPais.innerHTML = !guias.length ? "<p>Ainda não escrevi nada aqui.</p>" : (D.temas || []).map(function (t) {
        var v = guias.filter(function (g) { return g.tema === t.id; });
        return v.length ? '<section class="tema" id="' + esc(t.id) + '"><h2>' + esc(t.nome) + "</h2>" + listaGuias(v) + "</section>" : "";
      }).join("");
      doPais.insertAdjacentHTML("afterend", avisoDe(doPais.getAttribute("data-pais")));
    }

    /* fim de um guia: outros guias do mesmo país */
    var outros = document.getElementById("outros-guias");
    if (outros) {
      outros.insertAdjacentHTML("beforebegin", avisoDe(outros.getAttribute("data-pais")));
      var atual = location.pathname.split("/").pop().replace(/\.html$/, "");
      var mais = guiasDe(outros.getAttribute("data-pais")).filter(function (g) { return g.arquivo.replace(/\.html$/, "") !== atual; }).slice(0, 3);
      if (mais.length) { outros.hidden = false; outros.insertAdjacentHTML("beforeend", listaGuias(mais)); }
    }

    /* página inicial: os guias mais recentes */
    var inicio = document.getElementById("inicio-guias"), recentes = guiasDe().slice(0, 3);
    if (inicio && recentes.length) { inicio.hidden = false; document.getElementById("ultimos-guias").innerHTML = listaGuias(recentes); }
  }

  /* ---------- Desvios ---------- */
  function cartaoDesvio(d) {
    var ex = d.exemplo ? '<span class="etiqueta exemplo">exemplo</span> ' : "";
    var data = d.data ? '<span class="data mono">' + ex + esc(fmtData(d.data)) + "</span>" : "";
    if (d.tipo === "frase") return '<div class="desvio frase"><blockquote>' + esc(d.texto) + data + "</blockquote></div>";
    if (d.tipo === "nota") return '<div class="desvio nota"><div class="bilhete">' + esc(d.texto) + data + "</div></div>";
    if (d.tipo === "foto") {
      var img = d.src ? '<button type="button" class="abre-foto" aria-label="Ampliar a foto: ' + esc(d.legenda || "") + '"><img src="' + esc(d.src) + '" alt="' + esc(d.legenda || "Fotografia do Desvínculos") + '" loading="lazy"></button>'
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

  /* foto ampliada: clique abre, clique ou Esc fecha */
  function ligarFotos() {
    var dlg = null;
    document.addEventListener("click", function (e) {
      var b = e.target.closest(".abre-foto");
      if (!b || !window.HTMLDialogElement) return;
      if (!dlg) {
        dlg = document.createElement("dialog");
        dlg.className = "ampliada";
        dlg.addEventListener("click", function () { dlg.close(); });
        document.body.appendChild(dlg);
      }
      var img = b.querySelector("img");
      dlg.setAttribute("aria-label", img.alt);
      dlg.innerHTML = '<img src="' + esc(img.getAttribute("src")) + '" alt="' + esc(img.alt) + '"><button type="button" class="botao">Fechar</button>';
      dlg.showModal();
    });
  }

  function montarDesvios() {
    var grade = document.getElementById("grade-desvios");
    if (!grade) return;
    var filtros = document.getElementById("filtros-desvios");
    var itens = D.desvios || [];
    var NOMES = { frase: "Frases", nota: "Notas", foto: "Fotos", audio: "Áudios" };
    var ativo = "";

    function desenhar() {
      var v = itens.filter(function (d) { return !ativo || d.tipo === ativo; });
      grade.innerHTML = v.length ? v.map(cartaoDesvio).join("") : "<p>Ainda não há desvios deste tipo.</p>";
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
  montarInicio();
  preencherEstatisticas();
  montarDiario();
  montarGuias();
  montarServicos();
  montarDesvios();
  ligarFotos();
  /* o diário é montado aqui; só agora dá para ir até a entrada do link */
  if (location.hash.indexOf("#d-") === 0) { var alvo = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (alvo) alvo.scrollIntoView(); }
})();
