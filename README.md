# IA na pós-graduação: o que muda para você

Site em Quarto que traduz, por papel (discente, docente, coordenação de PPG, gestão, banca e parecerista), as normas da CAPES e do CNPq sobre inteligência artificial publicadas em 2026:

- **Portaria CAPES nº 494/2026** (DOU 14/12/2026): IA na pós-graduação *stricto sensu*, na avaliação e no fomento
- **Portaria CNPq nº 3.004/2026** (DOU 18/11/2026): IA generativa e preditiva na pesquisa apoiada pelo CNPq
- **Portaria CNPq nº 2.664/2026** (DOU 11/03/2026): Política de Integridade na Atividade Científica

Inclui o texto integral das duas primeiras, um modelo de declaração de uso de IA para teses e dissertações (no espírito do AIdIT) e um mapa, feito com `geobr`, das políticas institucionais de IA.

Publicado em **<https://provetelab.org/ia-pos-graduacao/>**. Complementa a palestra [*IA na redação científica*](https://provetelab.org/ia-escrita-cientifica/).

## Estrutura

```
index.qmd               # "Qual é o seu papel?"
papeis/*.qmd            # uma página por papel
normas/*.qmd            # visão geral e texto integral das portarias
normas/_*-texto.md      # transcrição das portarias (incluída nas páginas)
editoras.qmd            # políticas das editoras + slides da palestra
mapa.qmd                # mapa (R: geobr + leaflet)
dados/instituicoes.csv  # documentos institucionais verificados
dados/geo/              # cache dos contornos do geobr
acessos.qmd             # contador do GoatCounter
leituras.qmd, sobre.qmd
_freeze/                # resultado congelado do R (ver abaixo)
```

## Como atualizar o mapa

1. Edite `dados/instituicoes.csv`. Só entra documento **aberto e conferido**, com a data em `verificado_em`. O município precisa ter o nome do IBGE.
2. Renderize localmente (precisa de R com `sf`, `arrow`, `jsonlite`, `leaflet`, `dplyr`, `readr`; os contornos vêm do release de dados do `geobr`, já em cache em `dados/geo/`):

   ```bash
   quarto render
   ```

3. Faça commit também de `_freeze/`. O GitHub Actions **não roda R**: ele usa o resultado congelado (`freeze: auto`).

## Publicação

A cada push em `main`, o workflow `.github/workflows/publish.yml` renderiza e publica no GitHub Pages. Em *Settings → Pages* do repositório, a fonte deve ser **GitHub Actions**.

## Licença

Texto e código: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br). Atos oficiais não são protegidos por direito autoral (Lei nº 9.610/1998, art. 8º, IV).
