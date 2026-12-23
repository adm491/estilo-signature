# Classes e variáveis

Índice para achar rápido. O detalhe está no CSS: `grep` em `assets/css/`.

## Variáveis do tema (`tema.css`, geradas pelo `gerar-tema.mjs`)

| Variável | Para quê |
|---|---|
| `--m-fundo` | fundo da página |
| `--m-lateral` | fundo do menu |
| `--m-superficie` | fundo de cartão e campo |
| `--m-rebaixo` | área rebaixada dentro do cartão |
| `--m-hover` | cartão ou linha sob o cursor |
| `--m-linha` | borda fina |
| `--m-linha-forte` | borda de campo |
| `--m-tinta-1` | texto principal |
| `--m-tinta-2` | texto de apoio |
| `--m-tinta-3` | texto discreto (rótulo, placeholder) |
| `--m-acao` | botão principal e item ativo |
| `--m-acao-hover` | botão principal sob o cursor |
| `--m-acao-texto` | texto sobre a cor de ação |
| `--m-acao-suave` | fundo leve na cor da marca |
| `--m-acento` | destaque legível na cor da marca (texto, gráfico) |
| `--m-foco` | anel de foco |
| `--m-ok` | estado bom |
| `--m-ok-suave` | fundo do estado bom |
| `--m-alerta` | atenção (laranja) |
| `--m-alerta-suave` | fundo de atenção |
| `--m-erro` | problema |
| `--m-erro-suave` | fundo de problema |
| `--m-info` | informação |
| `--m-info-suave` | fundo de informação |
| `--m-perigo` | ação que apaga |
| `--m-sombra-card` | sombra de cartão |
| `--m-sombra-elevada` | sombra de menu e cartão sob o cursor |
| `--m-sombra-flutuante` | sombra de janela |
| `--m-veu` | fundo atrás da janela |

Fixas no `forma.css`: `--m-fonte`, `--m-fonte-codigo`, `--m-raio-controle` (12px), `--m-raio-card` (22px), `--m-raio-painel` (28px), `--m-raio-pilula`, `--m-largura-lateral` (256px). No `signature.css`: `--m-serifa`, `--sg-brilho`, `--sg-fio`.

## Forma: página, cabeçalho, cartão, campos, botões, menu, início, entrar (`forma.css`)

`.assinatura` · `.aviso` · `.botao` · `.carregando` · `.cartao` · `.documento` · `.erro` · `.leve` · `.m-abas` · `.m-atalho` · `.m-atalhos` · `.m-com-lateral` · `.m-conteudo` · `.m-data` · `.m-fora` · `.m-grupo` · `.m-i` · `.m-ico` · `.m-inicio` · `.m-item` · `.m-lateral` · `.m-login` · `.m-marca` · `.m-marca-logo` · `.m-marca-nome` · `.m-marca-sigla` · `.m-marca-topo` · `.m-menu-aberto` · `.m-menu-abrir` · `.m-menu-fechar` · `.m-menu-fundo` · `.m-ola` · `.m-pe` · `.m-sair` · `.m-selo` · `.m-seta` · `.m-solto` · `.m-sub` · `.m-tema` · `.on` · `.pequeno` · `.principal` · `.selo` · `.topo` · `.voltar`

## Camada Signature (não cria classe: muda título, cartão, item ativo, foco) (`signature.css`)

`.btn-principal` · `.cartao` · `.m-abas` · `.m-atalho` · `.m-conteudo` · `.m-inicio` · `.m-item` · `.m-ola` · `.principal` · `.topo`

## Peças de tela (`pecas.css`)

`.alerta` · `.botao` · `.erro` · `.info` · `.largo` · `.m-i` · `.num` · `.ok` · `.sg-acoes` · `.sg-campo` · `.sg-campos` · `.sg-etq` · `.sg-faixa` · `.sg-janela` · `.sg-janela-x` · `.sg-rola` · `.sg-tabela` · `.sg-vazio` · `.sg-veu`

## Tela de números (tudo dentro de `.sg`) (`numeros.css`)

`.alerta` · `.ant` · `.area` · `.bs` · `.c` · `.cheio` · `.d` · `.erro` · `.f` · `.h` · `.menor` · `.mes` · `.n` · `.ok` · `.p` · `.proj` · `.q` · `.r` · `.s` · `.sg` · `.sg-14` · `.sg-2` · `.sg-ag` · `.sg-agora` · `.sg-apoio` · `.sg-av` · `.sg-bar` · `.sg-bt` · `.sg-card` · `.sg-chip` · `.sg-dica` · `.sg-giga` · `.sg-graf` · `.sg-heroi` · `.sg-leg` · `.sg-li` · `.sg-lin` · `.sg-mapa` · `.sg-n` · `.sg-nota` · `.sg-or` · `.sg-ponto` · `.sg-proj` · `.sg-pulso` · `.sg-rot` · `.sg-s` · `.sg-sec` · `.sg-tr` · `.sg-vazio` · `.t` · `.v` · `.z`
