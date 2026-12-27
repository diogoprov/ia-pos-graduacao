// Página de acessos: gráfico de visitas por dia e mapa de visitas por país
// (e por estado, se houver). Lê assets/acessos.json, gerado no GitHub Actions
// a partir da API do GoatCounter (scripts/goatcounter_acessos.py).
(function () {
  "use strict";
  var COR = "#1c6e8c", ESCURO = "#144f64", VAZIO = "#f3eee3";
  var raiz = document.currentScript.src.replace(/assets\/acessos\.js.*$/, "");
  var fmtNum = new Intl.NumberFormat("pt-BR");
  var fmtDia = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", timeZone: "UTC" });
  var fmtData = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeStyle: "short", timeZone: "America/Sao_Paulo" });

  // Nomes que o GoatCounter dá em inglês
  var APELIDOS = { "federal district": "distrito federal" };
  function el(id) { return document.getElementById(id); }
  function aviso(id, txt) { var e = el(id); if (e) e.innerHTML = '<p class="acessos-aviso">' + txt + "</p>"; }
  function json(u) { return fetch(raiz + u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  // O GeoJSON segue a RFC 7946 (anéis externos em sentido anti-horário); o d3
  // espera o sentido horário e, sem inverter, pinta o "lado de fora" do polígono.
  function rebobinar(geo) {
    geo.features.forEach(function (f) {
      var g = f.geometry; if (!g) return;
      var polis = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];
      polis.forEach(function (aneis) {
        if (d3.geoArea({ type: "Polygon", coordinates: aneis }) > 2 * Math.PI) aneis.forEach(function (a) { a.reverse(); });
      });
    });
    return geo;
  }
  function semAcento(s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }
  function largura(id) { return Math.max(280, el(id).clientWidth || 640); }

  function grafico(dados) {
    var dias = dados.por_dia.filter(function (d) { return d.dia && d.dia >= String(dados.inicio).slice(0, 10); })
      .map(function (d) { return { dia: new Date(d.dia + "T00:00:00Z"), visitas: d.visitas || 0 }; });
    if (!dias.length) return aviso("acessos-grafico", "Ainda não há visitas registradas.");
    var g = Plot.plot({
      width: largura("acessos-grafico"), height: 260, marginLeft: 44,
      x: { type: "band", label: null, tickFormat: function (d) { return fmtDia.format(d); },
           ticks: (function () { var cabe = Math.max(2, Math.floor(largura("acessos-grafico") / 75)), passo = Math.ceil(dias.length / cabe);
             return dias.filter(function (_, i) { return i % passo === 0; }).map(function (d) { return d.dia; }); })() },
      y: { grid: true, label: "Visitas por dia", tickFormat: function (v) { return fmtNum.format(v); } },
      marks: [
        Plot.barY(dias, { x: "dia", y: "visitas", fill: COR, rx: 2 }),
        Plot.ruleY([0], { stroke: "#59616b" }),
        Plot.tip(dias, Plot.pointerX({ x: "dia", y: "visitas",
          title: function (d) { return fmtDia.format(d.dia) + ": " + fmtNum.format(d.visitas) + (d.visitas === 1 ? " visita" : " visitas"); } }))
      ]
    });
    el("acessos-grafico").replaceChildren(g);
  }

  function chavePais(geo) {
    var porIso = new Map(), porNome = new Map();
    geo.features.forEach(function (f) {
      if (f.properties.iso && f.properties.iso !== "-99") porIso.set(f.properties.iso.toUpperCase(), f);
      porNome.set(semAcento(f.properties.nome_en), f); porNome.set(semAcento(f.properties.nome), f);
    });
    return function (linha) {
      var id = String(linha.id || "").toUpperCase();
      return porIso.get(id) || porIso.get(id.split("-")[0]) || porNome.get(semAcento(linha.nome)) || null;
    };
  }

  function mapa(alvo, geo, contagem, projecao, rotulo) {
    var max = Math.max.apply(null, Array.from(contagem.values()).concat([1]));
    var w = largura(alvo);
    var m = Plot.plot({
      width: w, height: projecao === "equal-earth" ? Math.round(w * 0.5) : Math.min(Math.round(w * 0.9), 560),
      projection: projecao === "equal-earth" ? "equal-earth" : { type: "mercator", domain: geo, inset: 6 },
      color: { type: "sqrt", domain: [0, max], range: ["#cfe4ec", ESCURO], legend: true, label: "Visitas",
               ticks: 4, tickFormat: function (v) { return fmtNum.format(v); }, unknown: VAZIO },
      marks: [
        Plot.geo(geo, { fill: function (f) { return contagem.get(f) || null; }, stroke: "#ffffff", strokeWidth: 0.6 }),
        Plot.tip(geo.features, Plot.pointer(Plot.geoCentroid({
          title: function (f) { var n = contagem.get(f) || 0;
            return rotulo(f) + ": " + (n ? fmtNum.format(n) + (n === 1 ? " visita" : " visitas") : "nenhuma visita registrada"); } })))
      ]
    });
    el(alvo).replaceChildren(m);
  }

  function tabela(alvo, linhas, nomeDe) {
    var top = linhas.slice().sort(function (a, b) { return b.visitas - a.visitas; }).slice(0, 15);
    var html = '<table class="table table-sm acessos-tabela"><thead><tr><th>Local</th><th class="text-end">Visitas</th></tr></thead><tbody>' +
      top.map(function (l) { return "<tr><td>" + nomeDe(l) + '</td><td class="text-end">' + fmtNum.format(l.visitas) + "</td></tr>"; }).join("") +
      "</tbody></table>";
    el(alvo).innerHTML = html;
  }

  function iniciar() {
    if (typeof Plot === "undefined") return;
    Promise.all([json("assets/acessos.json"), json("assets/geo/paises.geojson")]).then(function (r) {
      var dados = r[0], paises = rebobinar(r[1]);
      el("acessos-atualizado").textContent = "Dados de " + fmtData.format(new Date(dados.atualizado_em)) +
        ", desde o lançamento do guia (17 de dezembro de 2026).";
      grafico(dados);

      var achar = chavePais(paises), cont = new Map(), semMapa = 0;
      dados.por_pais.forEach(function (l) { var f = achar(l); if (f) cont.set(f, (cont.get(f) || 0) + l.visitas); else semMapa += l.visitas; });
      var desenharMundo = function () { mapa("acessos-mapa", paises, cont, "equal-earth", function (f) { return f.properties.nome; }); };
      desenharMundo();
      tabela("acessos-tabela", dados.por_pais, function (l) { var f = achar(l); return f ? f.properties.nome : (l.nome || l.id || "Desconhecido"); });
      var notaMundo = semMapa ? (semMapa === 1 ? "1 visita vem de um local que não aparece neste mapa." : fmtNum.format(semMapa) + " visitas vêm de locais que não aparecem neste mapa.") : "";
      el("acessos-nota").textContent = notaMundo;

      var botoes = el("acessos-botoes");
      if (dados.por_estado && dados.por_estado.length) {
        json("assets/geo/estados.geojson").then(function (estados) {
          rebobinar(estados);
          var porUf = new Map(), porNome = new Map(), contUf = new Map(), semUf = 0;
          estados.features.forEach(function (f) { porUf.set(f.properties.uf, f); porNome.set(semAcento(f.properties.nome), f); });
          dados.por_estado.forEach(function (l) {
            var id = String(l.id || "").toUpperCase(), uf = id.indexOf("-") > 0 ? id.split("-")[1] : id;
            var nome = semAcento(l.nome), f = porUf.get(uf) || porNome.get(nome) || porNome.get(APELIDOS[nome] || "");
            if (f) contUf.set(f, (contUf.get(f) || 0) + l.visitas); else semUf += l.visitas;
          });
          var notaBrasil = semUf ? fmtNum.format(semUf) + (semUf === 1 ? " visita do Brasil não tem estado identificado." : " visitas do Brasil não têm estado identificado.") : "";
          if (!contUf.size) return;
          botoes.hidden = false;
          botoes.addEventListener("click", function (ev) {
            var b = ev.target.closest("button"); if (!b) return;
            botoes.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
            if (b.dataset.vista === "brasil") { mapa("acessos-mapa", estados, contUf, "mercator", function (f) { return f.properties.nome; }); el("acessos-nota").textContent = notaBrasil; }
            else { desenharMundo(); el("acessos-nota").textContent = notaMundo; }
          });
        });
      }
    }).catch(function () {
      aviso("acessos-grafico", "O gráfico ainda não está disponível. Os números acima e o painel público continuam valendo.");
      aviso("acessos-mapa", "O mapa ainda não está disponível.");
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
