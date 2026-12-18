// Gerador de declaração de uso de IA
// Adaptado, em JavaScript, da lógica do app Shiny do AIdIT
// (Drobniak et al. 2026; https://github.com/szymekdr/AI_reporting).
// Taxonomia traduzida; acréscimos para a Portaria CAPES nº 494/2026 (Art. 14)
// e a Portaria CNPq nº 3.004/2026 (Art. 4º). Roda só no navegador: nada é enviado.
(function () {
  "use strict";

  // Taxonomia AIdIT: área de uso -> categoria (CRediT) -> usos
  var TAX = [
    { id: "A", nome: "geração de conteúdo", classe: "ger", cats: [
      ["Conceitualização", ["geração de ideias"]],
      ["Curadoria de dados", ["busca de novas fontes de dados"]],
      ["Análise formal", ["geração de código novo", "formulação de modelo estatístico", "cálculos e modelagem matemática"]],
      ["Obtenção de financiamento", ["geração de seções de projeto"]],
      ["Investigação", ["geração de dados novos", "geração de materiais (imagens, estímulos, recursos)"]],
      ["Metodologia", ["identificação de métodos adequados", "elaboração ou revisão de protocolos"]],
      ["Visualização", ["geração de código para gráficos", "figuras geradas por IA"]],
      ["Redação", ["identificação de literatura a citar", "geração de texto a partir de instruções"]]
    ]},
    { id: "B", nome: "refinamento de conteúdo", classe: "ref", cats: [
      ["Curadoria de dados", ["limpeza de dados", "anotação de dados"]],
      ["Análise formal", ["refinamento de código existente"]],
      ["Obtenção de financiamento", ["edição e correção de texto de projeto"]],
      ["Investigação", ["ampliação de dados existentes", "modificação de materiais existentes"]],
      ["Metodologia", ["refinamento de métodos e protocolos"]],
      ["Validação", ["checagem cruzada de dados", "identificação e correção de erros"]],
      ["Visualização", ["revisão da estética visual"]],
      ["Redação", ["gestão de referências", "revisão de estilo, gramática e ortografia", "tradução*"]]
    ]},
    { id: "C", nome: "comparação de conteúdo", classe: "cmp", cats: [
      ["Conceitualização", ["comparação com diretrizes de agências de fomento"]],
      ["Curadoria de dados", ["mineração de texto dos dados coletados"]],
      ["Análise formal", ["síntese de múltiplas fontes de dados"]],
      ["Obtenção de financiamento", ["comparação de abordagens alternativas"]],
      ["Redação", ["identificação de contextos para a própria escrita"]]
    ]}
  ];

  var SEM_IA = ["concepção do problema", "formulação das hipóteses", "desenho metodológico e amostral",
    "coleta de dados", "análise dos dados", "interpretação dos resultados", "conclusões"];

  var TRABALHOS = { dissertacao: "desta dissertação", tese: "desta tese", artigo: "deste artigo",
    projeto: "deste projeto", relatorio: "deste relatório", trabalho: "deste trabalho" };

  var CHAVE = "declaracao-ia-v1";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var form, saida, listaFerr, nFerr = 0;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // ---- Interface -----------------------------------------------------------
  function blocoFerramenta(dados) {
    nFerr += 1;
    var i = nFerr, d = dados || {};
    var el = document.createElement("fieldset");
    el.className = "ferr";
    el.dataset.i = i;
    var html = '<legend>Ferramenta <span class="ferr-num"></span></legend>' +
      '<div class="ferr-campos">' +
      '<label>Nome <input type="text" data-k="nome" placeholder="ex.: ChatGPT, Claude, Copilot, DeepL" value="' + esc(d.nome || "") + '"></label>' +
      '<label>Versão ou modelo <input type="text" data-k="versao" placeholder="ex.: versão indicada na ferramenta" value="' + esc(d.versao || "") + '"></label>' +
      '<label>Período de uso <input type="text" data-k="periodo" placeholder="ex.: mar.–jun. de 2026" value="' + esc(d.periodo || "") + '"></label>' +
      '</div><p class="ferr-pergunta">Esta ferramenta foi usada para…</p><div class="ferr-tax">';
    TAX.forEach(function (area) {
      html += '<div class="tax-area ' + area.classe + '"><div class="tax-titulo">… ' + area.nome + '</div>';
      area.cats.forEach(function (cat) {
        html += '<div class="tax-cat"><span>' + cat[0] + '</span>';
        cat[1].forEach(function (uso) {
          var val = cat[0] + "|" + uso;
          var marcado = (d.usos || []).indexOf(val) >= 0 ? " checked" : "";
          html += '<label class="chk"><input type="checkbox" data-uso value="' + esc(val) + '"' + marcado + "> " + uso + "</label>";
        });
        html += "</div>";
      });
      html += "</div>";
    });
    html += '</div><label class="ferr-outro">Outro uso (opcional) <input type="text" data-k="outro" placeholder="descreva com suas palavras" value="' + esc(d.outro || "") + '"></label>' +
      '<button type="button" class="btn btn-sm btn-outline-secondary ferr-remover">Remover esta ferramenta</button>';
    el.innerHTML = html;
    el.querySelector(".ferr-remover").addEventListener("click", function () {
      if ($$(".ferr", listaFerr).length > 1) { el.remove(); numerar(); atualizar(); }
    });
    listaFerr.appendChild(el);
    numerar();
  }

  function numerar() {
    $$(".ferr", listaFerr).forEach(function (f, k) { f.querySelector(".ferr-num").textContent = k + 1; });
  }

  // ---- Estado ----------------------------------------------------------------
  function ler() {
    var radio = function (n) { var r = $('input[name="' + n + '"]:checked', form); return r ? r.value : ""; };
    return {
      trabalho: $("#d-trabalho", form).value,
      negativa: $("#d-negativa", form).checked,
      embutidas: $("#d-embutidas", form).checked,
      ferramentas: $$(".ferr", listaFerr).map(function (f) {
        var o = { usos: $$("input[data-uso]:checked", f).map(function (c) { return c.value; }) };
        $$("input[data-k]", f).forEach(function (c) { o[c.dataset.k] = c.value.trim(); });
        return o;
      }),
      semIa: $$("input[name=semia]:checked", form).map(function (c) { return c.value; }),
      semIaOutro: $("#d-semia-outro", form).value.trim(),
      verificacao: radio("verif"),
      quem: $("#d-quem", form).value.trim(),
      contra: $("#d-contra", form).value.trim(),
      normas: $$("input[name=norma]:checked", form).map(function (c) { return c.value; }),
      prompts: radio("prompts"),
      sigilo: $("#d-sigilo", form).checked,
      comentarios: $("#d-comentarios", form).value.trim()
    };
  }

  function aplicar(e) {
    if (!e) return;
    $("#d-trabalho", form).value = e.trabalho || "dissertacao";
    $("#d-negativa", form).checked = !!e.negativa;
    $("#d-embutidas", form).checked = !!e.embutidas;
    listaFerr.innerHTML = ""; nFerr = 0;
    (e.ferramentas && e.ferramentas.length ? e.ferramentas : [{}]).forEach(blocoFerramenta);
    $$("input[name=semia]", form).forEach(function (c) { c.checked = (e.semIa || []).indexOf(c.value) >= 0; });
    $("#d-semia-outro", form).value = e.semIaOutro || "";
    $$('input[name="verif"]', form).forEach(function (c) { c.checked = c.value === e.verificacao; });
    $("#d-quem", form).value = e.quem || "";
    $("#d-contra", form).value = e.contra || "";
    $$("input[name=norma]", form).forEach(function (c) { c.checked = (e.normas || []).indexOf(c.value) >= 0; });
    $$('input[name="prompts"]', form).forEach(function (c) { c.checked = c.value === e.prompts; });
    $("#d-sigilo", form).checked = !!e.sigilo;
    $("#d-comentarios", form).value = e.comentarios || "";
  }

  // ---- Texto -------------------------------------------------------------------
  function lista(itens) {
    if (itens.length <= 1) return itens.join("");
    return itens.slice(0, -1).join(", ") + " e " + itens[itens.length - 1];
  }

  function gerar(e) {
    var alvo = TRABALHOS[e.trabalho] || TRABALHOS.trabalho;
    if (e.negativa) {
      var t = "Nenhuma ferramenta de inteligência artificial foi utilizada intencionalmente na elaboração " + alvo + ".";
      if (e.embutidas) t += " Recursos de IA embutidos por padrão nos programas utilizados (como corretores ortográficos e buscadores) não puderam ser desativados e não foram usados para produzir o conteúdo do trabalho.";
      return t;
    }
    var ferr = e.ferramentas.filter(function (f) { return f.nome; });
    if (!ferr.length) return "";
    var partes = [];
    var desc = ferr.map(function (f) {
      var meta = [f.versao, f.periodo].filter(Boolean).join("; ");
      return f.nome + (meta ? " (" + meta + ")" : "");
    });
    partes.push("Na elaboração " + alvo + " foram utilizadas as seguintes ferramentas de inteligência artificial: " + lista(desc) + ".");
    ferr.forEach(function (f) {
      var porCat = {}, ordem = [];
      f.usos.forEach(function (v) {
        var p = v.split("|"), cat = p[0], uso = p[1].replace("*", "");
        if (!porCat[cat]) { porCat[cat] = []; ordem.push(cat); }
        if (porCat[cat].indexOf(uso) < 0) porCat[cat].push(uso);
      });
      var trechos = ordem.map(function (c) { return c + ": " + porCat[c].join("; "); });
      if (f.outro) trechos.push("Outros usos: " + f.outro);
      if (trechos.length) partes.push("Uso do " + f.nome + ", por etapa e finalidade: " + trechos.join(". ") + ".");
    });
    var sem = e.semIa.slice();
    if (e.semIaOutro) sem.push(e.semIaOutro);
    if (sem.length) partes.push("Não houve uso de IA em: " + lista(sem) + ".");
    if (e.verificacao === "sim") {
      var v = "Todo o conteúdo gerado ou modificado com IA foi verificado e validado";
      if (e.quem) v += " " + (/^(por|pel[oa]s?)\s/i.test(e.quem) ? e.quem : "por " + e.quem);
      if (e.contra) v += ", com conferência contra " + e.contra;
      partes.push(v + ". A responsabilidade pelo conteúdo é integralmente de quem assina o trabalho.");
    } else if (e.verificacao === "embutidas") {
      partes.push("O conteúdo gerado com IA foi verificado, exceto o produzido por recursos de IA embutidos em programas, que não puderam ser supervisionados.");
    }
    if (e.sigilo) partes.push("Nenhum dado pessoal, sigiloso ou não publicado de terceiros foi inserido em ferramentas de IA.");
    if (e.prompts === "apendice") partes.push("Instruções (prompts) representativas estão disponíveis em apêndice.");
    else if (e.prompts === "solicitacao") partes.push("Instruções (prompts) representativas estão disponíveis mediante solicitação.");
    if (e.normas.length) partes.push("Esta declaração atende " + lista(e.normas) + ".");
    if (e.comentarios) partes.push(e.comentarios);
    return partes.join(" ");
  }

  function avisos(e) {
    var a = [];
    if (e.negativa) return a;
    var ferr = e.ferramentas.filter(function (f) { return f.nome; });
    if (!ferr.length) a.push("Informe o nome de pelo menos uma ferramenta (CAPES, Art. 14; CNPq, Art. 4º, I).");
    ferr.forEach(function (f) {
      if (!f.usos.length && !f.outro) a.push("Indique para que o " + f.nome + " foi usado: a finalidade é obrigatória (CAPES, Art. 14; CNPq, Art. 4º, III).");
      if (!f.versao) a.push("Versão do " + f.nome + ": o CNPq pede a versão quando disponível (Art. 4º, I).");
    });
    if (e.verificacao !== "sim" && e.verificacao !== "embutidas") a.push("A verificação humana é exigida pelas duas normas (CAPES, Art. 31; CNPq, Art. 6º).");
    return a;
  }

  function atualizar() {
    var e = ler();
    $("#d-bloco-ferr").hidden = e.negativa;
    $("#d-embutidas-wrap").hidden = !e.negativa;
    saida.value = gerar(e);
    var av = avisos(e), ul = $("#d-avisos");
    ul.innerHTML = av.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
    ul.hidden = !av.length;
    try { localStorage.setItem(CHAVE, JSON.stringify(e)); } catch (err) { /* armazenamento indisponível */ }
  }

  function baixar(nome, conteudo, tipo) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
    a.download = nome;
    document.body.appendChild(a); a.click(); a.remove();
  }

  function avisar(btn, msg) {
    var orig = btn.textContent; btn.textContent = msg;
    setTimeout(function () { btn.textContent = orig; }, 1800);
  }

  document.addEventListener("DOMContentLoaded", function () {
    form = $("#gerador-declaracao");
    if (!form) return;
    saida = $("#d-saida");
    listaFerr = $("#d-ferramentas");
    var salvo = null;
    try { salvo = JSON.parse(localStorage.getItem(CHAVE)); } catch (err) { salvo = null; }
    if (salvo) aplicar(salvo); else blocoFerramenta();
    form.addEventListener("input", atualizar);
    form.addEventListener("change", atualizar);
    $("#d-add").addEventListener("click", function () { blocoFerramenta(); atualizar(); });
    $("#d-copiar").addEventListener("click", function (ev) {
      var b = ev.currentTarget;
      if (!saida.value) return;
      (navigator.clipboard ? navigator.clipboard.writeText(saida.value) : Promise.reject())
        .then(function () { avisar(b, "Copiado!"); })
        .catch(function () { saida.select(); document.execCommand("copy"); avisar(b, "Copiado!"); });
    });
    $("#d-txt").addEventListener("click", function () { if (saida.value) baixar("declaracao-uso-ia.txt", saida.value + "\n", "text/plain;charset=utf-8"); });
    $("#d-json").addEventListener("click", function () { baixar("declaracao-uso-ia.json", JSON.stringify(ler(), null, 2), "application/json"); });
    $("#d-carregar").addEventListener("change", function (ev) {
      var f = ev.target.files[0]; if (!f) return;
      f.text().then(function (t) { try { aplicar(JSON.parse(t)); atualizar(); } catch (err) { alert("Arquivo inválido: use um .json salvo por este gerador."); } });
      ev.target.value = "";
    });
    $("#d-limpar").addEventListener("click", function () {
      if (!confirm("Apagar tudo o que foi preenchido?")) return;
      try { localStorage.removeItem(CHAVE); } catch (err) { /* nada */ }
      aplicar({ trabalho: "dissertacao" }); atualizar();
    });
    atualizar();
  });
})();
