#!/usr/bin/env python3
"""Lê o corpo de uma issue do formulário "nova-instituicao.yml" e acrescenta a
sugestão em dados/sugestoes.csv, com situação "a_verificar".

Nada aqui entra no mapa: o mapa só lê dados/instituicoes.csv, e a passagem de
uma sugestão para lá é feita à mão, depois de abrir e conferir o documento.

Uso:
  python3 scripts/sugestao_para_csv.py --corpo corpo.md --issue 12 \
      --mensagem msg.md [--data 2026-12-18]

Escreve em $GITHUB_OUTPUT (se existir) a linha status=ok|erro|duplicado e grava
em --mensagem o texto a comentar na issue. Sai sempre com código 0, a não ser
por erro do próprio script.
"""
import argparse
import csv
import datetime as dt
import os
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SUGESTOES = RAIZ / "dados" / "sugestoes.csv"
INSTITUICOES = RAIZ / "dados" / "instituicoes.csv"
COLUNAS = ["issue", "instituicao", "municipio", "uf", "documento", "url",
           "abrangencia", "observacoes", "recebido_em", "situacao"]

# Rótulo do campo no formulário -> coluna
CAMPOS = {
    "Instituição (nome e sigla)": "instituicao",
    "Município e UF da sede": "municipio_uf",
    "Título e número do documento": "documento",
    "Link para o documento oficial": "url",
    "A quem o documento se aplica": "abrangencia",
    "Observações (opcional)": "observacoes",
}
OBRIGATORIOS = ["instituicao", "municipio_uf", "documento", "url", "abrangencia"]
UFS = set("AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split())


def ler_formulario(texto):
    """Divide o corpo em seções '### Rótulo' e devolve {coluna: valor}."""
    dados, atual, linhas = {}, None, []
    for linha in texto.replace("\r\n", "\n").split("\n") + ["### fim"]:
        if linha.startswith("### "):
            if atual in CAMPOS:
                valor = "\n".join(linhas).strip()
                dados[CAMPOS[atual]] = "" if valor == "_No response_" else valor
            atual, linhas = linha[4:].strip(), []
        else:
            linhas.append(linha)
    return dados


def limpar(valor, limite=500):
    valor = re.sub(r"\s+", " ", valor or "").strip()
    return valor[:limite]


def validar(d):
    erros = []
    faltam = [c for c in OBRIGATORIOS if not d.get(c)]
    for c in faltam:
        rotulo = next(k for k, v in CAMPOS.items() if v == c)
        erros.append(f"o campo **{rotulo}** está vazio")
    if d.get("url"):
        # aceita o link entre <...> ou como [texto](link)
        m = re.search(r"https?://[^\s<>()\[\]]+", d["url"])
        if not m:
            erros.append("o **link** precisa começar com `http://` ou `https://`")
        else:
            d["url"] = m.group(0).rstrip(".,;")
    if d.get("municipio_uf"):
        m = re.match(r"^(.+?)\s*[/\-–,]\s*([A-Za-z]{2})$", d["municipio_uf"].strip())
        if not m or m.group(2).upper() not in UFS:
            erros.append("**Município e UF** deve vir no formato `Cidade/UF`, com uma UF válida (ex.: `Campo Grande/MS`)")
        else:
            d["municipio"], d["uf"] = m.group(1).strip(), m.group(2).upper()
    return erros


def ler_csv(caminho):
    if not caminho.exists():
        return []
    with caminho.open(newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def principal():
    ap = argparse.ArgumentParser()
    ap.add_argument("--corpo", required=True)
    ap.add_argument("--issue", required=True, type=int)
    ap.add_argument("--mensagem", required=True)
    ap.add_argument("--data", default=dt.date.today().isoformat())
    a = ap.parse_args()

    d = ler_formulario(Path(a.corpo).read_text(encoding="utf-8"))
    erros = validar(d)

    def sair(status, mensagem):
        Path(a.mensagem).write_text(mensagem, encoding="utf-8")
        saida = os.environ.get("GITHUB_OUTPUT")
        if saida:
            with open(saida, "a", encoding="utf-8") as f:
                f.write(f"status={status}\n")
        print(status)
        return 0

    if erros:
        lista = "\n".join(f"- {e}" for e in erros)
        return sair("erro", "Obrigado pela sugestão! Não consegui registrá-la porque:\n\n"
                    f"{lista}\n\nÉ só **editar esta issue** (menu `···` → *Edit*) e corrigir: "
                    "o registro é refeito automaticamente.")

    url = d["url"]
    no_mapa = [r for r in ler_csv(INSTITUICOES) if r["url"].strip() == url]
    if no_mapa:
        r = no_mapa[0]
        return sair("duplicado", f"Obrigado! Este documento **já está no mapa** ({r['sigla']}: {r['documento']}). "
                    "Se alguma informação dele estiver errada, conte aqui nesta issue.")

    linhas = ler_csv(SUGESTOES)
    outras = [r for r in linhas if r["url"].strip() == url and r["issue"] != str(a.issue)]
    if outras:
        return sair("duplicado", f"Obrigado! Este documento já foi sugerido na issue #{outras[0]['issue']} "
                    "e aguarda conferência.")

    nova = {
        "issue": str(a.issue),
        "instituicao": limpar(d["instituicao"], 200),
        "municipio": limpar(d["municipio"], 100),
        "uf": d["uf"],
        "documento": limpar(d["documento"], 300),
        "url": url,
        "abrangencia": limpar(d["abrangencia"], 100),
        "observacoes": limpar(d.get("observacoes", ""), 1000),
        "recebido_em": a.data,
        "situacao": "a_verificar",
    }
    # Se a issue foi editada, a linha dela é substituída
    linhas = [r for r in linhas if r["issue"] != str(a.issue)] + [nova]
    linhas.sort(key=lambda r: int(r["issue"]))
    with SUGESTOES.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=COLUNAS, quoting=csv.QUOTE_MINIMAL, lineterminator="\n")
        w.writeheader()
        for r in linhas:
            w.writerow({c: r.get(c, "") for c in COLUNAS})
    return sair("ok", "Obrigado! A sugestão foi registrada em `dados/sugestoes.csv` e um pull request "
                "foi aberto para revisão. O documento será aberto e conferido antes de entrar no mapa.")


if __name__ == "__main__":
    sys.exit(principal())
