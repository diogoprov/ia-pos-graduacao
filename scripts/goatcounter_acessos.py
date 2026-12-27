#!/usr/bin/env python3
"""Baixa do GoatCounter as contagens agregadas de acesso ao guia.

Roda no GitHub Actions, antes do render. A chave da API vem do secret
GOATCOUNTER_KEY (variável de ambiente) e nunca é gravada nem impressa.
Grava assets/acessos.json com:
  - visitas por dia desde o lançamento;
  - visitas por país;
  - visitas por estado brasileiro, se o GoatCounter fornecer regiões.
Só números agregados: nenhum dado de visitante individual.

Sem a chave, ou se a API falhar, o script avisa e sai sem erro: a página
de acessos mostra um aviso no lugar do mapa e do gráfico.
"""
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone

BASE = "https://ia-pos-graduacao.goatcounter.com/api/v0"
INICIO = "2026-12-17T00:00:00Z"  # lançamento do guia
SAIDA = os.path.join(os.path.dirname(__file__), "..", "assets", "acessos.json")


def get(caminho, chave, **params):
    url = f"{BASE}/{caminho}?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={
        "Authorization": f"Bearer {chave}",
        "Content-Type": "application/json",
        "User-Agent": "ia-pos-graduacao-site",
    })
    time.sleep(0.3)  # limite da API: 4 requisições por segundo
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status, json.load(r)
    except urllib.error.HTTPError as e:
        return e.code, None


def estrutura(obj, nivel=0):
    """Descreve a forma de uma resposta (chaves e tipos), para o log."""
    if isinstance(obj, dict):
        return {k: estrutura(v, nivel + 1) for k, v in list(obj.items())[:12]}
    if isinstance(obj, list):
        return [estrutura(obj[0], nivel + 1)] if obj else []
    return type(obj).__name__


def paginar(caminho, chave, **params):
    itens, offset = [], 0
    while True:
        st, d = get(caminho, chave, limit=100, offset=offset, **params)
        if st != 200 or d is None:
            return st, itens
        itens += d.get("stats", [])
        if not d.get("more") or offset > 2000:
            return 200, itens
        offset += 100


def main():
    chave = os.environ.get("GOATCOUNTER_KEY", "").strip()
    if not chave:
        print("::warning::GOATCOUNTER_KEY ausente; a página de acessos fica sem mapa e gráfico.")
        return 0
    fim = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:00:00Z")
    janela = {"start": INICIO, "end": fim}

    st, total = get("stats/total", chave, **janela)
    print("stats/total:", st, json.dumps(estrutura(total)) if total else "")
    if st != 200 or not total:
        print(f"::warning::GoatCounter respondeu {st} em stats/total; nada foi gravado.")
        return 0
    por_dia = [{"dia": s.get("day"), "visitas": s.get("daily", 0)} for s in total.get("stats", [])]

    st, locais = paginar("stats/locations", chave, **janela)
    print("stats/locations:", st, len(locais), "linhas;",
          "exemplos de id/nome:", [(x.get("id"), x.get("name")) for x in locais[:5]])
    por_pais = [{"id": x.get("id"), "nome": x.get("name"), "visitas": x.get("count", 0)} for x in locais]

    # Regiões do Brasil (detalhe de uma localização), se a API oferecer
    por_estado = None
    br = next((x for x in locais if str(x.get("id", "")).upper() == "BR"
               or str(x.get("name", "")).lower() in ("brazil", "brasil")), None)
    if br is not None and br.get("id") is not None:
        st, reg = paginar(f"stats/locations/{urllib.parse.quote(str(br['id']))}", chave, **janela)
        print("stats/locations/<BR>:", st, len(reg), "linhas;",
              "exemplos:", [(x.get("id"), x.get("name")) for x in reg[:5]])
        if st == 200 and reg:
            por_estado = [{"id": x.get("id"), "nome": x.get("name"), "visitas": x.get("count", 0)} for x in reg]

    saida = {
        "atualizado_em": datetime.now(timezone.utc).isoformat(timespec="minutes"),
        "inicio": INICIO, "fim": fim,
        "total": total.get("total"),
        "por_dia": por_dia,
        "por_pais": por_pais,
        "por_estado": por_estado,
    }
    os.makedirs(os.path.dirname(SAIDA), exist_ok=True)
    with open(SAIDA, "w", encoding="utf-8") as f:
        json.dump(saida, f, ensure_ascii=False, indent=1)
    print(f"Gravado: {len(por_dia)} dias, {len(por_pais)} países,",
          "sem estados" if por_estado is None else f"{len(por_estado)} estados", f"total={saida['total']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
