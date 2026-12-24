# Padrões de composição

Marcação mínima de cada parte. As telas completas estão em `exemplos/` do pacote.

## Página

```html
<body>
  <header class="topo"><a class="voltar" href="/"><span data-icone="chevron-left"></span>Início</a><h1>Título da tela</h1></header>
  <main class="m-conteudo">
    <section>…cada section direta do main já é um cartão…</section>
    <h2>Subtítulo solto entre cartões</h2>
    <section class="cartao">…</section>
  </main>
</body>
```

O `casca.js` monta o menu lateral sozinho a partir de `window.SG_MENU` e põe o botão "Menu" no `.topo` em telas estreitas. Página sem menu (entrar, página pública): `<script src="casca.js" data-menu="nao">`.

## Menu

```js
window.SG_MENU = { nome: 'Nome do negócio', curto: 'NN', sobre: 'Gestão', logo: '/logo.png', padrao: 'light',
  usuario: { nome: 'Marina', papel: 'Dona · Nome do negócio' }, sair: '/sair',
  grupos: [{ titulo: 'Meu trabalho', itens: [{ rotulo: 'Clientes', href: '/clientes.html', icone: 'users-round', conta: 11 },
    { rotulo: 'Cobranças', href: '/cobrancas.html', icone: 'circle-dollar-sign', conta: 2, alerta: true }] }] };
```

`conta` põe o número à direita do item (`alerta: true` em vermelho, para o que pede ação). `usuario` vira o cartão no pé do menu. Com `<header class="topo">` na página, o `casca.js` monta a barra de cima: data em pílula, chave de claro e escuro e Sair (`barra: false` tira).

Poucos grupos (2 a 4) com nomes de gente, não de programador. O que a pessoa usa todo dia vem primeiro. Nada importante escondido em submenu: se a tela existe, tem atalho à vista.

## Primeira tela ("Minha mesa")

É a tela do painel da Souza Tech e a referência do estilo. Copie a marcação de `exemplos/inicio.html`. Tudo dentro de `<div class="sg sg-mesa">`, nesta ordem:

1. `.sg-mesa-topo`: a saudação (`.m-ola` com `h1` "Boa noite, `<span>`Nome`</span>`" e a data em `p`) e, ao lado, o cartão `.sg-primeiro` ("**Agora** o que pede você primeiro") com um item `.sg-att` e o botão `.sg-bt.cheio`.
2. `.sg-card.sg-heroi`: rótulo `.sg-rot`, O número `.sg-giga`, uma linha `.sg-sub` (use `.ruim` no que está em atraso) e o fio dos próximos 14 dias: `.sg-fio-t` (título e total) e `.sg-fio` com um `span.d` por dia (tamanho pelo valor; `.v` = nada vence; `.h` = hoje) e um `span.e` com o dia embaixo.
3. `.sg-paineis`: 4 painéis `a.sg-pnl`, cada um com `.sg-pnl-tit` (ícone em círculo, nome, seta), `.sg-pnl-num` (número em serifa com `small` de apoio) e UM gráfico: meia-lua `.sg-semi`, colunas `.sg-colunas` (`.sg-col`, `.hoje`, `.pico`) ou pílula `.sg-pil`. Legenda em `.sg-legp`.
4. `.sg-grade2`: à esquerda `.sg-sech` ("Precisa da sua atenção" com `.sg-conta`) e a lista de `.sg-att`; à direita um `.sg-linha-card`.

Nos gráficos, o arco é um `path` ou `rect` com `pathLength="100"` e `stroke-dasharray="P 100"` (P = porcentagem), pintado com um `linearGradient` de `--m-graf-a` a `--m-graf-b`. Cada degradê precisa de um `id` próprio na página.

## Clientes (lista em cartões)

`exemplos/clientes.html`: `.sg-kpis` com 4 `.sg-kpi` (ícone em círculo, rótulo `.l`, número `.n`, apoio `.d`; `.marca` no primeiro, `.erro`/`.alerta`/`.ok` pintam o número), título `.sg-titulo`, busca `.sg-busca`, filtros `.sg-chips` (`aria-pressed="true"` no escolhido) e a grade `.sg-clis` de `article.sg-cli`: topo `.sg-cli-top` com `.sg-avt` e `.sg-etq`, dados em `dl.sg-cli-info`, aviso `.sg-cli-aviso` e ações `.sg-cli-acoes` (`.sg-bt.cheio` só no urgente, `.contorno` nos outros, `.neutro` para abrir).

## Início com atalhos

`<body class="m-inicio">`, saudação grande (`.m-ola` com `.m-data`, `h1`, `.m-sub`) e a grade de atalhos (`.m-atalhos` > `a.m-atalho` com `.m-ico`, `b` e `.m-seta`). O primeiro atalho sai preenchido na cor de ação: ponha ali a ação mais usada.

## Tela de números (painel do dono)

Tudo dentro de `<div class="sg">`, nesta ordem:

1. `.sg-pulso`: uma frase dizendo como está o mês.
2. `.sg-card.sg-heroi`: rótulo (`.sg-rot`), O número (`.sg-giga`), comparação (`.sg-lin` com `.sg-chip`; `.sg-chip.v` quando caiu), gráfico (`svg.sg-graf` com `path.area`, `.mes`, `.ant`, `.proj`), legenda (`.sg-leg`) e projeção (`.sg-proj`).
3. `.sg-sec` "Agora, o que precisa de você": `.sg-agora` com cartões `.sg-ag` (`.erro`, `.alerta`, `.ok`), cada um com título `.t`, valor `.v`, uma frase e um botão `.sg-bt` (`.cheio` no mais urgente). Se não há nada: um `.sg-ag.ok` "Tudo em dia".
4. `.sg-apoio`: 4 cartões pequenos (`.sg-card` com `h3`, `.sg-n`, `.sg-s`).
5. `.sg-2`: pares de cartões (1,5 : 1). Barra de composição `.sg-bar` (`.f` ficou, `.c` custo, `.d` contas), origem `.sg-or` com `.r` e trilho `.sg-tr`, mapa de calor `.sg-mapa` (`.c` com `--o` de 0.18 a 1; `.c.z` tracejado = sem movimento), lista `.sg-li` com `.sg-av`.
6. `.sg-14`: os próximos 14 dias, duas barras por dia (`i.r` entra, `i.p` sai).
7. `.sg-nota`: de onde vêm os números.

Gráfico de linha: `viewBox="0 0 100 100" preserveAspectRatio="none"`; as linhas não engrossam porque o CSS usa `vector-effect: non-scaling-stroke`. Compare sempre "até o mesmo dia" do período anterior, nunca mês cheio contra mês pela metade.

## Tabela, etiquetas e avisos

`.sg-rola` > `table.sg-tabela` (coluna de dinheiro com `.num`). Situação em `.sg-etq` (`.ok`, `.alerta`, `.erro`, `.info`): sempre com texto, nunca só a cor. Aviso em linha: `.sg-faixa` (mesmas variações) com ícone. Lista vazia: `.sg-vazio` com uma frase dizendo o que fazer.

## Formulário

`.sg-campos` (grade que quebra sozinha) com `label.sg-campo` envolvendo o campo; `.largo` ocupa a linha toda; ajuda em `<small>`. Botões em `.sg-acoes`: o principal (`.botao.principal`) primeiro, o secundário (`button.leve`) ao lado. Um botão principal por tela.

## Janela

```html
<div class="sg-veu"><div class="sg-janela" role="dialog" aria-modal="true" aria-labelledby="t">
  <button class="sg-janela-x" aria-label="Fechar"><span data-icone="x"></span></button>
  <h2 id="t">Título</h2> … <div class="sg-acoes">…</div>
</div></div>
```

Fecha só no X. Não feche ao clicar no véu: a pessoa perde o que digitou.

## Entrar

`form.m-login` centralizado, sem menu, com o nome do negócio em `.m-sub` e, se houver, o logo em `<img>`.
