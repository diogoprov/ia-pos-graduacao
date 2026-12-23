// Comportamentos comuns a todas as páginas do guia.
(function () {
  "use strict";
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var toque = window.matchMedia && window.matchMedia("(hover: none)").matches;

  // ---- 1. Texto do artigo ao passar o mouse (ou tocar) -----------------------
  // Links para normas/<portaria>.html#artN mostram o texto do artigo numa janela.
  var cache = {};
  function pagina(url) {
    if (!cache[url]) {
      cache[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (t) { return new DOMParser().parseFromString(t, "text/html"); });
    }
    return cache[url];
  }
  function artigo(doc, id) {
    var ancora = doc.getElementById(id);
    if (!ancora) return null;
    var p = ancora.closest("p");
    if (!p) return null;
    var partes = [p.innerHTML], prox = p.nextElementSibling, n = 0;
    while (prox && n < 12 && !prox.querySelector('span[id^="art"]') && !/^H[1-6]$/.test(prox.tagName)) {
      partes.push(prox.outerHTML.indexOf("<p") === 0 ? prox.innerHTML : prox.textContent);
      prox = prox.nextElementSibling; n += 1;
    }
    var html = partes.map(function (x) { return "<p>" + x + "</p>"; }).join("");
    var tmp = document.createElement("div");
    tmp.innerHTML = html;
    if (tmp.textContent.length > 1400) {
      // artigo longo: mostra o começo
      var txt = tmp.textContent.slice(0, 1300);
      html = "<p>" + txt.slice(0, txt.lastIndexOf(" ")) + "…</p>";
    }
    return html;
  }
  function iniciarArtigos() {
    if (typeof window.tippy !== "function") return;
    $$('a[href*="#art"]').forEach(function (a) {
      var m = a.getAttribute("href").match(/^(.*?)(#art\d+)$/);
      if (!m) return;
      var alvo = new URL(a.getAttribute("href"), location.href);
      if (!/\/normas\/[^/]+\.html$/.test(alvo.pathname)) return;
      var id = m[2].slice(1);
      var mesma = alvo.pathname === location.pathname;
      a.classList.add("link-artigo");
      var inst = window.tippy(a, {
        content: "Carregando…",
        allowHTML: true,
        interactive: true,
        maxWidth: 460,
        placement: "auto",
        theme: "artigo",
        appendTo: document.body,
        trigger: toque ? "manual" : "mouseenter focus",
        delay: [250, 80],
        onShow: function (ins) {
          if (ins._carregado) return;
          var p = mesma ? Promise.resolve(document) : pagina(alvo.href);
          p.then(function (doc) {
            var html = artigo(doc, id);
            if (!html) { ins.setContent('<a href="' + alvo.href + '">Abrir o artigo na portaria →</a>'); return; }
            ins.setContent('<div class="artigo-pop">' + html + '<a class="artigo-ir" href="' + alvo.href + '">Ler na portaria →</a></div>');
            ins._carregado = true;
          }).catch(function () { ins.setContent('<a href="' + alvo.href + '">Abrir o artigo na portaria →</a>'); });
        }
      });
      if (toque) {
        // No celular: o primeiro toque mostra o artigo; o link "Ler na portaria" leva até ele.
        a.addEventListener("click", function (ev) {
          if (inst.state.isVisible) return;
          ev.preventDefault();
          $$(".link-artigo").forEach(function (o) { if (o._tippy && o !== a) o._tippy.hide(); });
          inst.show();
        });
      }
    });
    if (toque) {
      document.addEventListener("click", function (ev) {
        if (!ev.target.closest(".link-artigo") && !ev.target.closest(".tippy-box")) {
          $$(".link-artigo").forEach(function (o) { if (o._tippy) o._tippy.hide(); });
        }
      });
    }
  }

  // ---- 2. Botão "Copiar" nos modelos de texto ----------------------------------
  function iniciarCopiar() {
    $$(".modelo-declaracao").forEach(function (box) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-sm btn-outline-primary copiar-modelo";
      b.textContent = "Copiar texto";
      b.addEventListener("click", function () {
        var clone = box.cloneNode(true);
        clone.querySelectorAll(".copiar-modelo").forEach(function (x) { x.remove(); });
        var texto = clone.innerText.trim();
        var ok = function () { b.textContent = "Copiado!"; setTimeout(function () { b.textContent = "Copiar texto"; }, 1800); };
        if (navigator.clipboard) navigator.clipboard.writeText(texto).then(ok);
      });
      box.appendChild(b);
    });
  }

  // ---- 3. Tabelas largas viram blocos no celular -------------------------------
  function iniciarTabelas() {
    $$("table.empilhar, .empilhar table").forEach(function (t) {
      var cab = $$("thead th", t).map(function (th) { return th.textContent.trim(); });
      $$("tbody tr", t).forEach(function (tr) {
        $$("td", tr).forEach(function (td, i) { if (cab[i]) td.setAttribute("data-rotulo", cab[i]); });
      });
      t.classList.add("tabela-empilhavel");
    });
  }

  // ---- 4. Seletor "Ir para o artigo" nas portarias -----------------------------
  function iniciarSeletor() {
    var lugar = document.getElementById("ir-artigo");
    if (!lugar) return;
    var ids = $$('.texto-integral span[id^="art"]').map(function (s) { return s.id; });
    if (!ids.length) return;
    var sel = document.createElement("select");
    sel.className = "form-select form-select-sm";
    sel.setAttribute("aria-label", "Ir para o artigo");
    sel.innerHTML = '<option value="">Ir para o artigo…</option>' +
      ids.map(function (id) { return '<option value="' + id + '">Art. ' + id.slice(3) + "</option>"; }).join("");
    sel.addEventListener("change", function () { if (sel.value) location.hash = sel.value; });
    lugar.appendChild(sel);
  }

  // ---- 5. Destaca o papel atual na lista "Você também é…" -----------------------
  function iniciarPapeis() {
    $$(".outros-papeis li a").forEach(function (a) {
      if (new URL(a.getAttribute("href"), location.href).pathname === location.pathname) {
        a.parentNode.classList.add("op-atual");
        a.setAttribute("aria-current", "page");
      }
    });
  }

  // ---- 6. "Corrigir esta página": formulário já com o endereço, ou e-mail --------
  function iniciarCorrecao() {
    var rodape = document.querySelector(".nav-footer-left");
    if (!rodape) return;
    var pagina = location.origin + location.pathname;
    var titulo = document.title.replace(/ – .*$/, "");
    var gh = "https://github.com/diogoprov/ia-pos-graduacao/issues/new?template=correcao.yml" +
      "&title=" + encodeURIComponent("[Correção] " + titulo) +
      "&pagina=" + encodeURIComponent(pagina);
    var email = "mailto:diogo.provete@ufms.br?subject=" +
      encodeURIComponent("[IA na pós-graduação] Correção: " + titulo) +
      "&body=" + encodeURIComponent("Página: " + pagina + "\n\nO que está errado ou pode melhorar:\n\n\nFonte oficial (link):\n");
    var p = document.createElement("p");
    p.className = "corrigir-pagina";
    p.innerHTML = 'Achou um erro nesta página? <a href="' + gh + '" target="_blank" rel="noopener">Corrija pelo GitHub</a>' +
      ' ou <a href="' + email + '">por e-mail</a>.';
    rodape.appendChild(p);
  }

  // ---- Índice recolhível no celular --------------------------------------------
  // Abaixo de 768 px o Quarto esconde o "Nesta página" da margem; nas páginas
  // longas, uma cópia recolhível entra logo depois do título.
  function iniciarIndiceMovel() {
    var toc = document.querySelector("#TOC > ul");
    var cab = document.getElementById("title-block-header");
    if (!toc || !cab || toc.querySelectorAll("a").length < 4) return;
    var d = document.createElement("details");
    d.className = "toc-movel";
    var s = document.createElement("summary");
    s.textContent = "Nesta página";
    var lista = toc.cloneNode(true);
    $$("[id]", lista).forEach(function (el) { el.removeAttribute("id"); });
    $$("a", lista).forEach(function (a) {
      a.className = "";
      a.addEventListener("click", function () { d.open = false; });
    });
    d.appendChild(s);
    d.appendChild(lista);
    cab.insertAdjacentElement("afterend", d);
  }

  document.addEventListener("DOMContentLoaded", function () {
    iniciarIndiceMovel();
    iniciarCorrecao();
    iniciarPapeis();
    iniciarCopiar();
    iniciarTabelas();
    iniciarSeletor();
    iniciarArtigos();
  });
})();
