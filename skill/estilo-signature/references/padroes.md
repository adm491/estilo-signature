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
window.SG_MENU = { nome: 'Nome do negócio', curto: 'NN', logo: '/logo.png', padrao: 'light',
  grupos: [{ titulo: 'Dia a dia', itens: [{ rotulo: 'Vender', href: '/vender.html', icone: 'shopping-cart' }] }] };
```

Poucos grupos (2 a 4) com nomes de gente, não de programador. O que a pessoa usa todo dia vem primeiro. Nada importante escondido em submenu: se a tela existe, tem atalho à vista.

## Início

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
