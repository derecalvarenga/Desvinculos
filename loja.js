/* DESVÍNCULOS — página de venda. O conteúdo vem de "produto", em dados.js */
(function () {
  "use strict";
  var D = window.DESVINCULOS || {}, p = D.produto, el = document.getElementById("loja");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* serviço por orçamento: o botão abre um e-mail já preenchido, sem pagamento na página */
  if (p && p.pedido && D.contato) {
    p.link = "mailto:" + D.contato + "?subject=" + encodeURIComponent(p.pedido.assunto) + "&body=" + encodeURIComponent(p.pedido.mensagem.join("\n"));
  }

  /* sem produto, ou sem link seguro: não mostra botão */
  if (!p || !/^(https:\/\/|mailto:)/.test(p.link || "")) {
    var action = (D.newsletter && D.newsletter.action) || "";
    el.innerHTML = '<div class="loja-vazia"><h1>Ainda não tem nada à venda</h1>' +
      "<p>Quando tiver, vai ser aqui. Se quiser saber na hora, deixa seu e-mail: você entra na newsletter e eu aviso por lá.</p>" +
      '<form class="news" id="form-loja" method="post" novalidate>' +
      '<label class="pular" for="email-loja">E-mail</label>' +
      '<input type="email" id="email-loja" name="EMAIL" placeholder="seu e-mail" autocomplete="email" required>' +
      '<input type="text" name="email_address_check" value="" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">' +
      '<input type="hidden" name="locale" value="pt">' +
      '<button class="botao" type="submit">Me avisa</button></form><p class="news-msg" id="msg-loja" role="status"></p>' +
      '<p class="loja-nota">Seu e-mail fica só na newsletter, guardado no Brevo, o serviço que envia as cartas. Para sair, use o link no fim de qualquer carta' +
      (D.contato ? " ou escreva para " + esc(D.contato) : "") + ".</p></div>";
    var form = document.getElementById("form-loja");
    if (action) form.setAttribute("action", action);
    form.addEventListener("submit", function (e) {
      if (!action || !/^\S+@\S+\.\S+$/.test(form.elements.EMAIL.value.trim())) {
        e.preventDefault();
        document.getElementById("msg-loja").textContent = action ? "Confere o e-mail, parece que faltou algo." : "O aviso ainda não está funcionando. Volte em breve.";
      }
    });
    return;
  }

  document.title = p.nome + " · Desvínculos";
  var compra = '<div class="compra">' + (p.preco ? '<span class="preco">' + esc(p.preco) + "</span>" : "") +
    '<a class="botao" href="' + esc(p.link) + '">' + esc(p.botao || "Comprar") + "</a></div>";
  var lista = function (t) { return "<li>" + esc(t) + "</li>"; };
  el.innerHTML = '<section class="oferta' + (p.foto ? "" : " sem-foto") + '">' +
    (p.foto ? '<img src="' + esc(p.foto) + '" alt="' + esc(p.nome) + '">' : "") +
    "<div><h1>" + esc(p.nome) + '</h1><p class="oferta-frase">' + esc(p.frase) + "</p>" +
    ((p.precos || []).length ? '<ul class="precos">' + p.precos.map(function (x) { return "<li><span>" + esc(x[0]) + "</span><strong>" + esc(x[1]) + "</strong></li>"; }).join("") + "</ul>" : "") +
    (p.notaPreco ? '<p class="nota-preco">' + esc(p.notaPreco) + "</p>" : "") + compra + "</div></section>" +
    '<section class="loja-texto">' + (p.texto || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
    ((p.inclui || []).length ? "<h2>" + esc(p.incluiTitulo || "O que vem") + "</h2><ul>" + p.inclui.map(lista).join("") + "</ul>" : "") +
    ((p.passos || []).length ? "<h2>Como funciona</h2><ol>" + p.passos.map(lista).join("") + "</ol>" : "") +
    ((p.precisa || []).length ? "<h2>O que eu preciso saber</h2><ul>" + p.precisa.map(lista).join("") + "</ul>" : "") +
    ((p.perguntas || []).length ? "<h2>" + esc(p.perguntasTitulo || "Antes de comprar") + "</h2><dl>" + p.perguntas.map(function (q) { return "<dt>" + esc(q[0]) + "</dt><dd>" + esc(q[1]) + "</dd>"; }).join("") + "</dl>" : "") +
    compra + (p.notaFinal ? '<p class="nota-preco">' + esc(p.notaFinal) + "</p>" : "") + "</section>";
})();
