# IA na pós-graduação: o que muda para você

[![Publicação](https://github.com/diogoprov/ia-pos-graduacao/actions/workflows/publish.yml/badge.svg)](https://github.com/diogoprov/ia-pos-graduacao/actions/workflows/publish.yml)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25363691.svg)](https://doi.org/10.5281/zenodo.25363691)
[![Licença: CC BY 4.0](https://img.shields.io/badge/licen%C3%A7a-CC%20BY%204.0-1c6e8c.svg)](LICENSE)

**Site:** <https://provetelab.org/ia-pos-graduacao/>

Guia que traduz, por papel, as normas da CAPES e do CNPq sobre inteligência artificial publicadas em 2026. A pessoa responde "Qual é o seu papel?" e chega a um resumo do que muda e do que fazer, com link para cada artigo citado.

| Papel | Página |
|---|---|
| Discente | `papeis/discente.qmd` (inclui modelo de declaração de uso de IA para tese e dissertação) |
| Docente e orientação | `papeis/docente.qmd` |
| Coordenação de PPG | `papeis/coordenacao.qmd` |
| Gestão (pró-reitorias, reitoria, direções de instituto) | `papeis/gestao.qmd` |
| Banca examinadora | `papeis/banca.qmd` |
| Parecerista de projetos (CNPq e CAPES) | `papeis/parecerista.qmd` |

## Normas cobertas

- **Portaria CAPES nº 494/2026** (DOU 14/12/2026): IA na pós-graduação *stricto sensu*, na avaliação e no fomento. Texto integral no site.
- **Portaria CNPq nº 3.004/2026** (DOU 18/11/2026): IA generativa e preditiva na pesquisa apoiada pelo CNPq. Texto integral no site.
- **Portaria CNPq nº 2.664/2026** (DOU 11/03/2026): Política de Integridade na Atividade Científica. Resumo dos dispositivos sobre IA.

Os textos integrais foram transcritos das publicações oficiais e conferidos contra elas. Atos oficiais não são protegidos por direito autoral (Lei nº 9.610/1998, art. 8º, IV).

## O que mais o site tem

- **Gerador de declaração:** formulário que monta, no navegador, a declaração de uso de IA no formato AIdIT, adaptado do [aplicativo de Drobniak et al.](https://github.com/szymekdr/AI_reporting) para atender à CAPES e ao CNPq.
- **Perguntas frequentes e glossário:** respostas curtas com o artigo da norma; quando a norma não trata do ponto, isso é dito.
- **Editoras:** resumo das políticas das editoras científicas, com os slides da palestra [*IA na redação científica*](https://provetelab.org/ia-escrita-cientifica/).
- **Mapa institucional:** universidades e instituições de pesquisa com normas, políticas ou guias próprios sobre IA. Ao passar o mouse sobre um ponto, aparecem os links dos documentos.
- **Leituras:** materiais recomendados, como o guia de Sampaio, Sabbatini e Limongi (2024) e o AIdIT (Drobniak et al. 2026).
- **Acessos:** contador público do [GoatCounter](https://ia-pos-graduacao.goatcounter.com).

## Estrutura do repositório

```
index.qmd               # "Qual é o seu papel?"
faq.qmd                 # perguntas frequentes e glossário
declaracao.qmd          # gerador de declaração (JavaScript em assets/declaracao.js)
novidades.qmd           # histórico de atualizações
assets/site.js          # texto dos artigos ao passar o mouse, botão copiar, tabelas no celular
papeis/*.qmd            # uma página por papel
normas/*.qmd            # visão geral e páginas de cada portaria
normas/_*-texto.md      # transcrição das portarias (incluída nas páginas)
editoras.qmd            # políticas das editoras + slides da palestra
mapa.qmd                # mapa (R: sf + leaflet, contornos do geobr/IPEA)
dados/instituicoes.csv  # documentos institucionais abertos e conferidos (entram no mapa)
dados/pendentes.csv     # documentos encontrados que ainda não puderam ser conferidos
dados/sugestoes.csv     # sugestões recebidas pelo formulário, à espera de conferência
dados/geo/              # cache dos contornos (estados e sedes municipais)
acessos.qmd             # contador do GoatCounter
leituras.qmd, sobre.qmd
_freeze/                # resultado congelado do R (ver abaixo)
```

## Como atualizar o mapa

1. Edite `dados/instituicoes.csv`. Só entra documento **aberto e conferido**, com a data em `verificado_em`. O município precisa ter o nome do IBGE.
2. Documentos encontrados mas ainda não conferidos ficam em `dados/pendentes.csv`, com o motivo. Ao conferir um, mova a linha para `instituicoes.csv`.
3. Renderize localmente (precisa de R com `sf`, `arrow`, `jsonlite`, `leaflet`, `dplyr`, `readr`; os contornos vêm do release de dados do `geobr`, já em cache em `dados/geo/`):

   ```bash
   quarto render
   ```

4. Faça commit também de `_freeze/`. O GitHub Actions **não roda R**: ele usa o resultado congelado (`freeze: auto`).

## Publicação

A cada push em `main`, o workflow `.github/workflows/publish.yml` renderiza o site com Quarto e publica no GitHub Pages. Em *Settings → Pages*, a fonte deve ser **GitHub Actions**. O workflow também pode ser disparado à mão na aba *Actions*.

## Correções e sugestões

Encontrou um erro, uma norma nova ou a política de IA da sua instituição? Use os formulários: [política de uma instituição](https://github.com/diogoprov/ia-pos-graduacao/issues/new?template=nova-instituicao.yml) ou [correção e sugestão](https://github.com/diogoprov/ia-pos-graduacao/issues/new?template=correcao.yml), sempre com o link do documento oficial. Sem conta no GitHub, escreva para [diogo.provete@ufms.br](mailto:diogo.provete@ufms.br).

O formulário de instituição é processado por um bot (`.github/workflows/sugestao-para-pr.yml` + `scripts/sugestao_para_csv.py`): ele lê a issue, confere se os campos obrigatórios, o link e o `Cidade/UF` estão em ordem, acrescenta a sugestão a `dados/sugestoes.csv` com situação `a_verificar` e abre um *pull request*. Se faltar algo, ou se o documento já estiver no mapa, o bot responde na issue; quem sugeriu pode editá-la e o registro é refeito. **Nada entra no mapa automaticamente:** antes de aceitar o PR, abra o documento e passe a linha para `dados/instituicoes.csv`.

Para o bot abrir PRs, *Settings → Actions → General → Workflow permissions* precisa estar com **Read and write permissions** e **Allow GitHub Actions to create and approve pull requests** marcado.

## Aviso

Este guia é material de orientação. Não é parecer jurídico nem posição oficial da CAPES, do CNPq ou de qualquer instituição. Em caso de dúvida, vale o texto publicado no Diário Oficial da União.

## Uso de IA

Este guia foi feito com apoio de IA generativa. A declaração está na página [*Sobre*](https://provetelab.org/ia-pos-graduacao/sobre.html), e o passo a passo, em [`AI-interaction-log.md`](AI-interaction-log.md).

## Como citar

Provete DB (2026). *IA na pós-graduação: o que muda para você.* Zenodo. <https://doi.org/10.5281/zenodo.25363691>

Esse DOI sempre aponta para a versão mais recente. Para citar uma versão específica, use o DOI dela no [Zenodo](https://doi.org/10.5281/zenodo.25363691) (a v1.0.0 é <https://doi.org/10.5281/zenodo.25363692>). Cada nova versão publicada (*release*) é arquivada automaticamente. O GitHub também oferece a citação pronta em "Cite this repository", a partir do `CITATION.cff`.

## Licença

Texto e código: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br), com as exceções descritas em [LICENSE](LICENSE).
