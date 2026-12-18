# Registro de interação com IA

Este arquivo registra como a inteligência artificial foi usada para construir este guia. Ele complementa a [declaração de uso de IA](https://provetelab.org/ia-pos-graduacao/sobre.html#declaração-de-uso-de-inteligência-artificial) da página *Sobre*, no espírito do AIdIT ([Drobniak et al. 2026](https://doi.org/10.1186/s41073-026-00230-1)): declarar o que a IA fez, o que a pessoa decidiu e como o resultado foi conferido.

| | |
|---|---|
| **Ferramenta** | Claude (Anthropic), via Claude Code, em sessão na nuvem com acesso a terminal, navegador automatizado e GitHub |
| **Período** | 17 a 18 de dezembro de 2026 (uma única sessão) |
| **Arquivamento** | Zenodo, [doi:10.5281/zenodo.25363691](https://doi.org/10.5281/zenodo.25363691) |
| **Responsável** | Diogo B. Provete |
| **Etapas com IA** | curadoria de dados, redação, programação, publicação |
| **Etapas sem IA** | escolha do tema, do público e dos papéis; escolha das normas; decisões de escopo e de publicação; criação do repositório e das contas; configuração do GitHub Pages |

## Divisão do trabalho

**Decidido pelo autor:** o objetivo do site; a página inicial organizada por "Qual é o seu papel?"; os papéis (incluindo a fusão de "revisor" e "parecerista" e a inclusão de diretores de institutos em "gestão"); as três portarias; o uso de Quarto, GitHub Pages e do pacote `geobr` (IPEA); o vínculo com a palestra *IA na redação científica*; o modelo de declaração para teses com referência ao AIdIT; a inclusão do e-book de Sampaio, Sabbatini e Limongi (2024); o contador de acessos; a retirada do mapa de fundo; as perguntas frequentes; a adaptação do aplicativo do AIdIT; o arquivamento no Zenodo e a autorização do repositório lá; a autorização de cada ação no repositório.

**Feito pela IA, sob essas instruções:**

- Localizar e baixar os textos oficiais e transcrever as Portarias CAPES nº 494/2026 e CNPq nº 3.004/2026 para Markdown, com âncoras por artigo. O PDF da CNPq nº 3.004 foi indicado pelo autor.
- Redigir os resumos e as listas de ações de cada papel a partir do texto das normas, com link para cada artigo citado.
- Adaptar o modelo de declaração de uso de IA do slide da palestra.
- Buscar políticas institucionais de IA, abrir cada documento e montar `dados/instituicoes.csv`. Os que não puderam ser conferidos foram para `dados/pendentes.csv`.
- Escrever o código: site em Quarto, estilos, mapa em R (`sf` e `leaflet`, contornos do `geobr`), contador do GoatCounter e workflow de publicação.
- Auditar o site (acessibilidade, links e uso no celular), propor melhorias e implementá-las.
- Escrever as perguntas frequentes e o gerador de declaração, adaptado do aplicativo do AIdIT.
- Preparar os metadados de arquivamento no Zenodo.

## Como o resultado foi conferido

- **Textos das portarias:** extraídos dos PDFs oficiais e comparados palavra por palavra entre dois métodos de extração. As citações literais nas páginas de papel foram conferidas contra essa transcrição.
- **Mapa:** só entrou documento que foi aberto e cujo título, número e assunto foram conferidos, com a data em `verificado_em`. Documentos que não abriram, deram erro 404 ou tinham tema não confirmado ficaram de fora, listados com o motivo em `dados/pendentes.csv`.
- **Referências:** vieram da palestra do autor ou de indicação dele (o e-book foi conferido na página da editora). Os links das normas e dos documentos institucionais foram abertos antes de entrar no site.
- **Site:** cada versão foi gerada sem erros e conferida com capturas de tela; a auditoria incluiu capturas em tamanho de celular.
- **Limitações declaradas:** alguns sites estavam fora do alcance da rede do ambiente usado, e o que não pôde ser aberto foi registrado como pendente, não presumido. O guia não é parecer jurídico.

## Cronologia das instruções

Horários em UTC. As instruções do autor estão transcritas literalmente.

| Quando | Instrução do autor | O que foi feito |
|---|---|---|
| 17/12 20:14 | "Quero fazer um site para orientar os usuários e atores das pós-graduações brasileiras sobre as recentes mudanças na política de IA da CAPES CNPq. Quero que a página inicial, o landing page, seja alguma que você pode clicar, e tem uma pergunta inicial: qual é o seu papel? E aí embaixo diz discente, docente, coordenador de pós-graduação, gestor, participante de banca, revisor, parecerista de projeto do CNPq. Então eu quero que esse site faça um resumo e aponte as ações para cada um desses atores, de acordo com essas 3 portarias que saíram do CNPq e da CAPES, 2 do CNPq e da CAPES. E também, por fim, tem uma aba, algum outro tipo de divisão em que tem um mapa do Brasil, em que você passe o mouse e ele aponte o link para as políticas de IA para cada instituição, por exemplo, o FMS e outras que existem no Brasil." | Pedido interrompido pelo autor antes da execução. |
| 17/12 20:15 | "Proponha um plano para este site. Idealmente eu queria que fosse em quarto, mas aceito sugestões suas. Eu também gostaria de apontar essa palestra de IA para os usuários entenderem as políticas, que seria algo complementar, as políticas das editoras. E eu também gostaria talvez que fosse criado um outro repositório diferente no GitHub, para servir o site a partir do GitHub Pages. Acho que o pacote do IPEA é melhor para o mapa do Brasil. Tem um pacote do pessoal do IPEA que tem o mapa do Brasil e eu acho que é melhor." | Plano proposto: Quarto, páginas por papel, páginas das normas, editoras, mapa com `geobr` e `leaflet`, repositório novo. Perguntas sobre nome do repositório, papéis e normas. |
| 17/12 20:21 | "Prefiro ia-pos-graduacao, o repo será público, revisor é o parecerista de projetos, sim, gestor inclui essas pessoas, mas também diretores de institutos. As portarias são essas mesmas" | Escopo fechado: seis papéis. Início da coleta dos textos oficiais. |
| 17/12 20:25 | "Esqueci de dizer. Eu também quero que na área de discente tenha um template, um modelo para declarar na tese o uso de IA, e isso pode vir do slide deck da palestra. E também eu quero que seja referenciado o IDIT lá do Brianik, que eu cito na palestra." | Modelo de declaração adaptado do slide da palestra; referência ao AIdIT (Drobniak et al. 2026) tal como citada na palestra do autor. |
| 17/12 21:14 | "https://www.uesc.br/ppgeca/2026/portaria-cnpq-3004-2026.pdf" | Texto da Portaria CNPq nº 3.004 transcrito a partir desse PDF, que reproduz a página do DOU. |
| 17/12 21:14 | "Criei o repositório" | Arquivos do site preparados para o repositório. |
| 17/12 21:27 | "https://portcom.intercom.org.br/ebooks/detalheEbook.php?id=57203 inclua também um link para este ebook como referência sugerida. É um material muito bom" | E-book conferido na página da editora e incluído em *Leituras*. |
| 17/12 21:29 | "Podemos ter um mapinha que mostre os acessos em tempo real ao site? Ou um gráfico que mostre o número de acessos?" | Proposto o GoatCounter (contador aberto, sem rastreamento de dados pessoais, segundo a própria ferramenta). |
| 17/12 21:33 | "Preciso dessas informações" (com captura da tela de cadastro do GoatCounter) | Orientação para o cadastro. |
| 17/12 21:37 | "Pronto. Fiz tudo no settings, ficou o ia-pos-graduacao" | Contador e página *Acessos* incluídos. Mapa gerado e conferido. Primeiro envio ao repositório, num branch de trabalho. |
| 17/12 21:55 | "Crie o main e faça o readme enquanto eu ajusto o settings, e guarde a lista de sites que você não conseguiu abrir em algum lugar pra eu conferir depois" | Branch `main` criado; README reescrito; `dados/pendentes.csv` criado com 14 documentos e o motivo de cada um. |
| 17/12 21:58 | "GitHub pages feito" | Publicação disparada; falhou por regra de proteção do ambiente `github-pages`. Causa diagnosticada no registro da execução. |
| 17/12 22:00 | "Faça o merge dos dois branches pra ficar apenas com o main e depois apague o Claude. Me peça autorização" | Branches verificados (idênticos); autorização pedida. |
| 17/12 22:05 | "Já troquei o default branch e rodei de novo no actions e nada" | Causa confirmada: a regra do ambiente só permitia o branch antigo. Ajuste indicado ao autor. |
| 17/12 23:05 | "Pode apagar, já ajustei o environment" | Branch de trabalho apagado na cópia local; a exclusão no GitHub ficou com o autor, por falta de permissão do ambiente. |
| 17/12 23:05 | "Site tá no ar" | Publicação conferida. |
| 17/12 23:09 | "O mapa do site saiu com a marca d'água , mas ri tenho o api key do OSM no .Renv" | Perguntas sobre a marca d'água e sobre o serviço da chave. |
| 17/12 23:22 | "O mapa usa Carto" (com captura de tela) e "Eu tenho a API do carto" | Causa identificada: a CARTO passou a exigir chave. Opções apresentadas, com o alerta de que a chave ficaria pública. |
| 17/12 23:27 | "Publique sem o mapa de fundo" | Mapa de fundo removido e publicado. |
| 17/12 23:32 | "Apaguei a branch, confira" | Conferido: só o `main` permanece. |
| 18/12 00:06 | "Faça uma auditoria do site e me diga como ele pode ser melhorado, pense tanto nas informações quanto UX" | Auditoria de acessibilidade (axe, WCAG AA), dos 45 links externos e do uso no celular; recomendações por prioridade. |
| 18/12 00:10 | "Crie um AI InTeraction log.md e guarde no repo publico" | Este arquivo. |
| 18/12 00:15 | "Implemente as mudanças. Gostei dessa ideia da FAQ, para o modelo, tente adaptar o ShinyApp do repo do AIdiT. Ligue o site no Zenodo. Já autorizei o repo no Zenodo" | Melhorias da auditoria implementadas: descrições e imagem de prévia, contraste, cabeçalhos de tabela, navegação entre papéis, data de atualização, texto do artigo ao passar o mouse ou tocar, tabelas e página inicial para celular, mapa com legenda e formulário. Página de perguntas frequentes com glossário, escrita a partir do texto integral das portarias, com a marca "A norma não diz" onde elas silenciam. Gerador de declaração reescrito em JavaScript a partir da lógica do app Shiny do AIdIT (`code/app.R` do repositório `szymekdr/AI_reporting`, que não tem arquivo de licença: o código não foi copiado, só a taxonomia, traduzida e creditada). Quadro do que falta a CAPES publicar, roteiro de literacia e minuta para regimento (rotulados como sugestão do guia), página de novidades, formulários de *issue*. Metadados para o Zenodo (`.zenodo.json`, `CITATION.cff`); a criação da versão (*release*) no GitHub, que dispara o arquivamento, ficou com o autor, porque o ambiente usado não tem permissão para criar *releases*. Testes no navegador: gerador, janelas dos artigos, celular e acessibilidade (axe). |
| 18/12 00:32 | "Me peça autorização para criar a release" | Explicado que a criação de *releases* é bloqueada pelo ambiente, com ou sem autorização, e que o bloqueio não seria contornado. Oferecido o envio da tag. |
| 18/12 00:32 | "Pode enviar a tag" | Envio da tag recusado pelo GitHub (erro 403 do ambiente); tag local apagada. Passo a passo para o autor criar tag e *release* pela interface do GitHub. |
| 18/12 00:33 | "Esse é o meu ORCID https://orcid.org/0000-0002-0097-0651" | Dígito verificador conferido; ORCID incluído no `.zenodo.json`, no `CITATION.cff` e na citação da página *Sobre*. |
| 18/12 00:36 | "Publiquei e release" | *Release* v1.0.0 conferida no GitHub; registro conferido na API do Zenodo (autor, ORCID, afiliação, licença, idioma). DOI incluído no README, na página *Sobre*, em *Novidades* e no `CITATION.cff`. |
| 18/12 00:39 | "Para que serviria o formulário do Google?" | Explicado: alternativa às *issues* do GitHub para quem não tem conta. |
| 18/12 00:40 | "Veja o que o repo Brazilian tadpole fez nesse sentido, ele criou um modelo de issue que não exige conta do GitHub" | Repositório lido. Constatado que o modelo de lá também exige conta (o próprio site avisa); o que ele tem é formulário de *issue*, links pré-preenchidos e um bot que transforma a *issue* em *pull request*. Proposta de adaptação. |
| 18/12 00:46 | "Implemente todos e inclua o meu endereço de e-mail diogo.provete@ufms.br" | Links pré-preenchidos no mapa (por instituição e por estado) e no rodapé ("Achou um erro nesta página?"); bot `sugestao-para-pr.yml` que registra a sugestão em `dados/sugestoes.csv` e abre PR, sem pôr nada no mapa automaticamente; e-mail institucional como via sem conta no GitHub. |
| 18/12 | "Acrescente o About e tags no repositório" | Alteração recusada pelo ambiente (erro 403 em configurações do repositório); texto de descrição, site e tópicos entregue para o autor colar. |
| 18/12 | "Gostei dessa página […] acho que podeis ter um subheading ou algo assim para literatura sobre uso de IA para pesquisa e na pós-graduação […] aceito sugestões" | Nova seção em *Leituras*. Cada referência (autores, título, revista, volume, páginas, DOI) conferida na OpenAlex; resumos escritos a partir dos resumos dos trabalhos, com o tipo de evidência indicado. |
| 18/12 | "Busque os estudos brasileiros sobre IA na pós-graduação" | Busca na OpenAlex (palavras-chave em português e inglês, filtro de país). Selecionados 12 trabalhos com dados próprios ou análise documental; excluídas revisões bibliográficas sem dados. Metadados e desenho de cada estudo conferidos no registro completo da OpenAlex; resumos escritos a partir dos resumos dos trabalhos. |
| 18/12 | "Gostei da ideia do quadro para orientadores. Implemente" | Quadro em `_quadro-orientadores.md`, incluído em *Leituras* e em *Docente e orientador*. Cada linha resume achados dos estudos já conferidos e aponta o artigo da norma correspondente, conferido no texto integral; as práticas sugeridas estão marcadas como sugestão do guia. |
| 18/12 | "Confira o Behr & Menezes e o dataset do Zenodo" | Behr & Menezes: metadados conferidos na OpenAlex; os materiais no OSF exigem login (erro 401) e não foram lidos. Conjunto de dados de Santos et al. (Zenodo): planilha baixada e lida. Documentos apontados nela abertos nos sites oficiais: Resolução Unesp nº 13/2025, Portaria Unesp nº 125/2025 e Guia de Boas Práticas Científicas da USP (3ª ed.) conferidos e incluídos no mapa; Unifesp (erro 403) e UFRJ (Google Drive) registrados em `pendentes.csv`; Informação CAD nº 5/2025 da Unicamp lida e descartada por não ser norma. |
| 18/12 | Link da Resolução nº 17/2025/PROPGPQ da Unifesp | O site exige verificação anti-robô; a tentativa de abri-lo com navegador automatizado foi bloqueada e não foi contornada. Documento não incluído até ser lido. |
| 18/12 | PDF da Resolução nº 17/2025/PROPGPQ enviado pelo autor | PDF lido na íntegra (despacho de 11/12/2025 e resolução de 08/12/2025, com códigos verificadores do SEI). Incluído no mapa; retirado de `pendentes.csv`. |
| 18/12 | PDF da revisão (2026) das Diretrizes sobre Integridade Acadêmica da UFRJ enviado pelo autor | Lido na íntegra. Não incluído no mapa: sem data de aprovação nem ato de publicação, com marcas de texto inacabado. Registrado em `pendentes.csv`; o PDF não foi publicado no repositório. |
| 18/12 | PDF das Recomendações da CRIA/UFRJ e notícias do Conexão UFRJ (18/3/2026 e 23/9/2026) enviados pelo autor | Lidos. As notícias oficiais confirmam que a revisão das Diretrizes ainda é minuta em consulta pública e que as recomendações da CRIA são consultivas. UFRJ segue em `pendentes.csv`; nenhum PDF foi publicado no repositório. |
| 18/12 | Link do regulamento do PPG em Zoologia (Museu Nacional/UFRJ) | Não aberto: o certificado TLS do site não pôde ser verificado, e a verificação não foi desativada. Registrado como pista em `pendentes.csv`. |
| 18/12 | PDF do regulamento do PPG em Zoologia (Museu Nacional/UFRJ) enviado pelo autor | Lido na íntegra (diretrizes de IA generativa do programa, 2026; declaração de uso ou de não uso obrigatória). Incluído no mapa como guia de programa, com o link oficial indicado pelo autor; o PDF não foi publicado no repositório. |
| 18/12 | PDFs da Resolução Consepe/UFPB nº 57/2025, da Resolução Consuni/UFDPar nº 157/2025 e do Guia de IA generativa da UFBA enviados pelo autor | Lidos. Os três estavam em `pendentes.csv` por falha de download e entraram no mapa. Para a UFPB, o link antigo dá 404, e o mapa aponta para a verificação de autenticidade no SIPAC indicada no próprio documento. Nenhum PDF foi publicado no repositório. |
| 18/12 | PDFs das Diretrizes de IA generativa da UFRGS e das Orientações da PRG/Unicamp, com o link oficial da UFRGS | Lidos. O PDF da Unicamp foi baixado do site da PRG e é idêntico à cópia enviada; o site da UFRGS não completou o download, e o link é o indicado pelo autor. Ambos entraram no mapa como guias institucionais e saíram de `pendentes.csv`. Nenhum PDF foi publicado no repositório. |
| 18/12 | Link do Guia para o Uso Ético e Responsável da IA na UFPel | Aberto e lido (o endereço, que antes dava 404, agora responde). Incluído no mapa como guia institucional e retirado de `pendentes.csv`. |
| 18/12 | PDFs da Portaria Normativa GR-Ufes nº 310/2026 (com link oficial), das Diretrizes de IA da UCPel, do Plano de Trabalho do GT-IA da UFF e do guia da UFPel | Lidos. Ufes (idêntica ao PDF oficial) e UCPel entraram no mapa; a UFF segue em `pendentes.csv` como plano de trabalho, sem regras de uso; a UFPel já tinha entrado pelo link oficial. Nenhum PDF foi publicado no repositório. |
| 18/12 | Link das Diretrizes para o uso de IA nas IES (repositório da UFAM) | Aberto e lido: é o documento do GT de IA da Andifes (versão revisada de 18/11/2025), não uma norma da UFAM. Não entrou no mapa; entrou em Leituras como referência nacional e saiu de `pendentes.csv`. |
| 18/12 | PDFs da Portaria GR-Ufes nº 310/2026 (de novo) e da Resolução FD/UFG nº 02/2026 | Ufes: cópia idêntica à já conferida, nada a mudar. UFG: lida na íntegra; regula o TCC da graduação em Direito, segue fora do mapa por escopo, com o registro do que ela traz sobre IA em `pendentes.csv`. Nenhum PDF foi publicado no repositório. |
| 18/12 | "O link da Unesp no pendências era de uma pós lato sensu. O da Embrapa não abre e também não está no escopo do site" | As duas linhas de `pendentes.csv` passaram para fora do escopo, com o motivo informado pelo autor. |
| 18/12 | "Atualize o pendentes" | Revisão de todas as linhas. Nova busca achou a Deliberação CONSU-A-005/2026 da Unicamp (texto oficial lido na página da Procuradoria Geral), que entrou no mapa. A pista da Unicamp passou a ser a regulamentação prevista no art. 7º; o link do Brasil Participativo (Unifesp) está inativo; UFRJ e UFF sem novidade. |
| 18/12 | Sugestão de leituras: Nature d41586-025-03572-w e Chronicle "Your students need an AI-aware professor" | Nature: metadados conferidos no OpenAlex (Sen Gupta 2025, 647:27–28); texto integral não acessível (login), descrição baseada em resumos encontrados na busca. Chronicle: site bloqueia acesso automático (403); autor e data conferidos em duas fontes da busca. Ambos entraram em Leituras. |

## Dados e privacidade

Nenhum manuscrito, projeto ou dado não publicado de terceiros foi inserido na ferramenta. Todo o material usado é público: atos oficiais, documentos institucionais publicados, a palestra do autor e referências publicadas.
