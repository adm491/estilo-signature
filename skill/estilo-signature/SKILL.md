---
name: estilo-signature
description: Aplica o estilo Signature, da Souza Tech, em qualquer interface - painel elegante que usa as cores da marca do cliente com contraste garantido, saudação e números grandes em serifa, um número que manda em cada tela, botão e item ativo em degradê da marca, painéis com gráfico (meia-lua, colunas, pílula), cartões bem arredondados sem borda, menu lateral solto, temas claro e escuro. Use sempre que pedirem "estilo Signature", "estilo Souza Tech", "igual aos sistemas da Souza Tech", ou uma tela nova ou redesign de sistema de loja, salão, restaurante, hotel, painel do dono ou dashboard "nesse estilo", mesmo sem citar o nome.
---

# Estilo Signature

> Estilo e licença da **Souza Tech (Nelson Filho)**, MIT. Avisos de terceiros em `AVISOS-DE-TERCEIROS.md`.

## Atualização

Se `~/.estilo-signature` existir, rode `bash ~/.estilo-signature/install.sh --check` (Windows: `install.ps1 -Check`) antes de começar. Havendo versão nova, avise o usuário em uma linha e só atualize se ele pedir.

## A ideia em uma frase

O sistema veste a marca de quem usa: você informa a cor da marca e o estilo calcula o resto, sempre legível. Nunca escolha cor no olho.

## Antes de codar

1. Abra no navegador os exemplos que mais parecem com o pedido (pasta `exemplos/` do pacote, em `~/.estilo-signature/exemplos/` quando instalado): `inicio.html` (a primeira tela, "Minha mesa": saudação, o número que manda, painéis com gráfico e o que pede atenção), `clientes.html` (números, busca, filtros e cartões), `numeros.html` (painel do dono), `formulario.html` (campos e janela), `entrar.html`. A `inicio.html` é a referência que manda: é a tela do painel da Souza Tech.
2. Pergunte ou descubra as cores da marca (principal, fundo, texto). Sem marca definida, use uma cor só e deixe o gerador montar o resto.
3. Olhe o projeto alvo e diga em poucas linhas o que vai mudar. Mude só a aparência: regras de negócio, rotas e dados ficam como estão.

## Instalar no projeto

```bash
node assets/gerar-tema.mjs "#D8B878" "#0B0B0D" "#F4F1EA" > tema.css   # principal, fundo, texto
```

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700&display=swap">
<link rel="stylesheet" href="tema.css">            <!-- cores da marca (gerado) -->
<link rel="stylesheet" href="css/forma.css">       <!-- forma: cartões, menu, campos, botões -->
<link rel="stylesheet" href="css/signature.css">   <!-- a camada Signature -->
<link rel="stylesheet" href="css/pecas.css">       <!-- tabela, etiquetas, formulário, janela -->
<link rel="stylesheet" href="css/numeros.css">     <!-- o número que manda e a tela de números -->
<link rel="stylesheet" href="css/mesa.css">        <!-- primeira tela, painéis com gráfico, cartões de cliente -->
<script src="icones.js"></script><script src="menu.js"></script><script src="casca.js"></script>
```

Copie os arquivos de `assets/` **mantendo os comentários do topo de cada arquivo, o `LICENSE.txt` e os avisos de terceiros**. A ordem dos CSS importa. Tema escuro: `data-theme="dark"` no `<html>`; se o fundo da marca for escuro, o gerador avisa que o escuro é o padrão. Em React ou Tailwind, importe os mesmos CSS depois do preflight e leve os tokens `--m-*` para o tema.

**Carregue as duas fontes**: Plus Jakarta Sans (texto) e Playfair Display 600 e 700 (saudação e números grandes). Pelo link acima ou por `@fontsource-variable/plus-jakarta-sans` e `@fontsource/playfair-display`. Sem a Playfair os números caem em Times e a tela perde a cara do estilo.

## O que faz parecer Signature

- **Cor vem da marca, com conta feita.** Só `--m-acao` (botão, item ativo) e `--m-acento` (destaque, gráfico, fio) carregam a marca. Texto sempre com contraste 4,5:1 ou mais em toda superfície; quem garante é o `gerar-tema.mjs`. Nunca escreva hex de marca dentro de componente.
- **Um número manda.** Cada tela tem UM herói (`.sg-heroi` + `.sg-giga`); o resto é apoio, menor. Vários cartões do mesmo peso é o erro mais comum.
- **Saudação e números grandes em serifa.** Playfair Display 700 na saudação (`.m-ola h1`, com o nome na cor da marca dentro de um `<span>`), no número que manda (`.sg-giga`) e nos números dos painéis (`.sg-pnl-num`, `.sg-n`). O título da página na barra de cima é leve, na letra normal. Números pequenos de lista ficam na letra normal com `tabular-nums`.
- **Cartões sem borda, com sombra larga e fraca.** O fio da cor da marca (`--sg-fio`) fica só no número que manda e na janela. Um brilho bem leve no topo da página (`--sg-brilho`). Nada de neon.
- **A mesa.** No computador a primeira tela fica dentro de um painel grande (`.sg-mesa`, cor `--m-mesa`) que segura os cartões.
- **Gráfico pequeno em cada painel.** Meia-lua (`.sg-semi`), colunas (`.sg-colunas`) ou pílula (`.sg-pil`), sempre no degradê da marca (`--m-graf-a` a `--m-graf-b`) sobre um trilho neutro.
- **Estado não se confunde com a marca.** Verde, laranja, vermelho e azul só para estado (`--m-ok`, `--m-alerta`, `--m-erro`, `--m-info`). Aviso é laranja, nunca amarelo, para não brigar com marca dourada.
- **Ação principal em pílula, em degradê da marca** (`--m-acao-hi` a `--m-acao`), com a letra do tema (`--m-acao-texto`): escura no dourado, branca no azul. O gerador escolhe a que dá para ler. Item ativo do menu no mesmo degradê. A secundária é contorno na cor da marca (`.contorno`) ou neutra.
- **Raios grandes e sombra fraca:** cartão 24px, mesa 30px, menu 28px, controle 12 a 14px, etiqueta 999px.
- **Menu lateral solto** da borda no computador, com contador à direita do item, a chave de claro e escuro ("Aparência") e o cartão de quem está usando no pé; gaveta com botão de menu no celular.
- **Barra de cima:** título leve, data em pílula, chave de claro e escuro e Sair (o `casca.js` monta).
- **Frase do pulso no topo** das telas de números: uma linha em português comum dizendo como está ("15% acima de novembro até o mesmo dia").
- **Honestidade:** nunca invente número. Sem dado, escreva "sem dados" (`.sg-vazio`); célula sem movimento fica tracejada.
- **Toque e foco:** alvos de 44px ou mais, campo com fonte de 16px, foco visível de 3px, respeita `prefers-reduced-motion`.
- **Janela fecha só no X**, no canto direito de cima. Clicar fora não fecha.
- **Computador usa a largura toda** (conteúdo até 1600px, grades de 3 e 4 colunas); o celular mostra as mesmas coisas em uma coluna.

## Onde procurar

| Preciso de | Abra |
|---|---|
| Como montar a primeira tela, menu, janela, clientes, tela de números | `references/padroes.md` |
| Achar uma classe ou variável | `references/classes.md`, depois `grep` em `assets/css/` |
| Ícone certo e tamanhos | `references/icones.md` (arquivos em `assets/icones/`) |
| Cores de uma marca | `assets/gerar-tema.mjs` |
| Tela pronta para copiar a marcação | `exemplos/*.html` do pacote |

**Ícones são parte do estilo.** Use Lucide em menu, botões, atalhos e avisos. Nunca emoji no lugar de ícone. Sem React: `<span data-icone="wallet"></span>` (o `casca.js` troca pelo SVG) ou cole o SVG de `assets/icones/`. Com React: `lucide-react`, traço 1.9, 18px.

## Antes de entregar

- Compare sua tela lado a lado com o exemplo mais parecido (screenshot, se der).
- Confira claro, escuro, 375px de largura e computador largo. Nada pode rolar para o lado.
- Troque a cor da marca por outra bem diferente (uma clara, uma escura) e veja se o texto continua legível.
- Não use o nome nem o logo da Souza Tech no produto de destino.
- Informe na entrega: estilo Signature, da Souza Tech (MIT).
