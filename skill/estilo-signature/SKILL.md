---
name: estilo-signature
description: Aplica o estilo Signature, da Souza Tech, em qualquer interface - painel elegante que usa as cores da marca do cliente com contraste garantido, títulos em serifa, um número que manda em cada tela, cartões bem arredondados com fio na cor da marca, menu lateral solto, temas claro e escuro. Use sempre que pedirem "estilo Signature", "estilo Souza Tech", "igual aos sistemas da Souza Tech", ou uma tela nova ou redesign de sistema de loja, salão, restaurante, hotel, painel do dono ou dashboard "nesse estilo", mesmo sem citar o nome.
---

# Estilo Signature

> Estilo da **Souza Tech** (licença MIT). A forma das telas deriva do estilo de **Matheus Mongarde** no [ZapFlow OS](https://github.com/matheusmongarde/zapflow) (MIT): o crédito da forma é dele. Ícones: Lucide (ISC).

## Atualização

Se `~/.estilo-signature` existir, rode `bash ~/.estilo-signature/install.sh --check` (Windows: `install.ps1 -Check`) antes de começar. Havendo versão nova, avise o usuário em uma linha e só atualize se ele pedir.

## A ideia em uma frase

O sistema veste a marca de quem usa: você informa a cor da marca e o estilo calcula o resto, sempre legível. Nunca escolha cor no olho.

## Antes de codar

1. Abra no navegador os exemplos que mais parecem com o pedido (pasta `exemplos/` do pacote, em `~/.estilo-signature/exemplos/` quando instalado): `numeros.html` (painel do dono), `inicio.html` (saudação e atalhos), `clientes.html` (tabela), `formulario.html` (campos e janela), `entrar.html`.
2. Pergunte ou descubra as cores da marca (principal, fundo, texto). Sem marca definida, use uma cor só e deixe o gerador montar o resto.
3. Olhe o projeto alvo e diga em poucas linhas o que vai mudar. Mude só a aparência: regras de negócio, rotas e dados ficam como estão.

## Instalar no projeto

```bash
node assets/gerar-tema.mjs "#C8A24A" "#0B0B0D" "#F4F1EA" > tema.css   # principal, fundo, texto
```

```html
<link rel="stylesheet" href="tema.css">            <!-- cores da marca (gerado) -->
<link rel="stylesheet" href="css/forma.css">       <!-- forma: cartões, menu, campos, botões -->
<link rel="stylesheet" href="css/signature.css">   <!-- a camada Signature -->
<link rel="stylesheet" href="css/pecas.css">       <!-- tabela, etiquetas, formulário, janela -->
<link rel="stylesheet" href="css/numeros.css">     <!-- só nas telas de números -->
<script src="icones.js"></script><script src="menu.js"></script><script src="casca.js"></script>
```

Copie os arquivos de `assets/` **mantendo os comentários de crédito e os três arquivos de licença** (condição da MIT e da ISC). A ordem dos CSS importa. Tema escuro: `data-theme="dark"` no `<html>`; se o fundo da marca for escuro, o gerador avisa que o escuro é o padrão. Em React ou Tailwind, importe os mesmos CSS depois do preflight e leve os tokens `--m-*` para o tema.

Títulos usam Playfair Display quando a fonte está disponível (carregue você, por exemplo `@fontsource/playfair-display`); sem ela cai em Georgia. O texto usa Plus Jakarta Sans, com a fonte do sistema de reserva. O pacote não baixa fonte de fora.

## O que faz parecer Signature

- **Cor vem da marca, com conta feita.** Só `--m-acao` (botão, item ativo) e `--m-acento` (destaque, gráfico, fio) carregam a marca. Texto sempre com contraste 4,5:1 ou mais em toda superfície; quem garante é o `gerar-tema.mjs`. Nunca escreva hex de marca dentro de componente.
- **Um número manda.** Cada tela tem UM herói (`.sg-heroi` + `.sg-giga`); o resto é apoio, menor. Vários cartões do mesmo peso é o erro mais comum.
- **Título em serifa, número em letra reta.** Serifa (`--m-serifa`) só em título e saudação. Números em Plus Jakarta Sans com `tabular-nums` (na Georgia os algarismos sobem e descem).
- **Fio e brilho na cor da marca.** Cartões com borda fina misturada ao acento (`--sg-fio`) e um brilho bem leve no topo da página (`--sg-brilho`). Nada de neon nem degradê decorativo forte.
- **Estado não se confunde com a marca.** Verde, laranja, vermelho e azul só para estado (`--m-ok`, `--m-alerta`, `--m-erro`, `--m-info`). Aviso é laranja, nunca amarelo, para não brigar com marca dourada.
- **Ação principal em pílula** na cor da marca; a secundária é clara, ao lado. Item ativo do menu em degradê suave da cor de ação.
- **Raios grandes e sombra fraca:** cartão 22px, painel 28px, controle 12px, etiqueta 999px.
- **Menu lateral solto** da borda no computador; gaveta com botão "Menu" no celular.
- **Frase do pulso no topo** das telas de números: uma linha em português comum dizendo como está ("15% acima de novembro até o mesmo dia").
- **Honestidade:** nunca invente número. Sem dado, escreva "sem dados" (`.sg-vazio`); célula sem movimento fica tracejada.
- **Toque e foco:** alvos de 44px ou mais, campo com fonte de 16px, foco visível de 3px, respeita `prefers-reduced-motion`.
- **Janela fecha só no X**, no canto direito de cima. Clicar fora não fecha.
- **Computador usa a largura toda** (conteúdo até 1600px, grades de 3 e 4 colunas); o celular mostra as mesmas coisas em uma coluna.

## Onde procurar

| Preciso de | Abra |
|---|---|
| Como montar tela, menu, janela, tela de números | `references/padroes.md` |
| Achar uma classe ou variável | `references/classes.md`, depois `grep` em `assets/css/` |
| Ícone certo e tamanhos | `references/icones.md` (arquivos em `assets/icones/`) |
| Cores de uma marca | `assets/gerar-tema.mjs` |
| Tela pronta para copiar a marcação | `exemplos/*.html` do pacote |

**Ícones são parte do estilo.** Use Lucide em menu, botões, atalhos e avisos. Nunca emoji no lugar de ícone. Sem React: `<span data-icone="wallet"></span>` (o `casca.js` troca pelo SVG) ou cole o SVG de `assets/icones/`. Com React: `lucide-react`, traço 1.9, 18px.

## Antes de entregar

- Compare sua tela lado a lado com o exemplo mais parecido (screenshot, se der).
- Confira claro, escuro, 375px de largura e computador largo. Nada pode rolar para o lado.
- Troque a cor da marca por outra bem diferente (uma clara, uma escura) e veja se o texto continua legível.
- Não use o nome nem o logo da Souza Tech ou do ZapFlow no produto de destino.
- Informe na entrega: estilo Signature (Souza Tech, MIT), forma derivada do estilo de Matheus Mongarde (ZapFlow OS, MIT), ícones Lucide (ISC).
