# Estilo Signature

Skill para Claude Code, Codex e outras IAs que aplica em qualquer sistema o estilo **Signature**, da Souza Tech: o painel veste as cores da marca de quem usa, com contraste garantido por conta, títulos em serifa e um número que manda em cada tela.

**A forma das telas deriva do estilo de [Matheus Mongarde](https://github.com/matheusmongarde)** no [ZapFlow OS](https://github.com/matheusmongarde/zapflow), organizado como skill em [estilo-mongarde](https://github.com/xCONEx/estilo-mongarde). O Signature é uma camada por cima. Licença MIT (veja `LICENSE`).

## Instalar

macOS e Linux:

```bash
curl -fsSL https://raw.githubusercontent.com/adm491/estilo-signature/main/install.sh | bash
```

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/adm491/estilo-signature/main/install.ps1 | iex
```

O instalador coloca a skill em dois lugares:

| Pasta | Quem lê |
|---|---|
| `~/.claude/skills/estilo-signature` | Claude Code |
| `~/.agents/skills/estilo-signature` | Codex e outras ferramentas que seguem o padrão [Agent Skills](https://agentskills.io) |

É preciso ter o `git`. Se preferir ler antes de rodar, baixe o arquivo e abra.

## Atualizar

Rode o mesmo comando de instalação. Para só consultar se há versão nova:

```bash
bash ~/.estilo-signature/install.sh --check
```

A skill também consulta ao ser usada e avisa. Ela não atualiza sozinha. Novidades em [CHANGELOG.md](CHANGELOG.md).

## Usar

No Claude Code, dentro do seu projeto:

```
/estilo-signature aplica no meu sistema com a cor #2f9e44, mostra o plano antes
```

No Codex (ou digite `/skills` para ver a lista):

```
$estilo-signature aplica no meu sistema, mostra o plano antes
```

Em outra IA que não carrega skills sozinha, peça:

```
Leia ~/.agents/skills/estilo-signature/SKILL.md e aplique esse estilo no meu sistema, mostra o plano antes
```

Sem IA: gere o tema com a cor da sua marca e carregue os CSS nesta ordem.

```bash
node skill/estilo-signature/assets/gerar-tema.mjs "#2f9e44" > tema.css
```

`tema.css`, `forma.css`, `signature.css`, `pecas.css`, `numeros.css`.

## O que tem de diferente

- **Cores da marca com conta feita.** Você passa a cor principal (e, se quiser, fundo e texto); o gerador devolve tema claro e escuro com texto sempre legível (4,5:1 ou mais) e botão com texto branco que dá para ler.
- **Um número manda.** Cada tela tem um número herói; o resto é apoio.
- **Título em serifa, número em letra reta** com algarismos alinhados.
- **Tela de números do dono:** frase do pulso, vendido contra o mês passado até o mesmo dia, projeção, o que precisa de atenção agora, sobrou no mês, mapa de calor, próximos 14 dias.
- **Honestidade:** onde falta dado a tela diz "sem dados".
- **Feito para quem não é de computador:** alvos de toque grandes, foco bem visível, janela que só fecha no X.

## O que vem

- `skill/estilo-signature/assets/css/`: `forma.css`, `signature.css`, `pecas.css`, `numeros.css`.
- `assets/gerar-tema.mjs`: cores da marca viram `tema.css` (Node 18+, sem dependências).
- `assets/casca.js`: menu lateral solto, gaveta no celular e botão de tema, para quem não usa React.
- `assets/icones/` e `assets/icones.js`: 40 ícones em SVG (Lucide, licença ISC).
- `references/`: padrões de composição, índice de classes e mapa de ícones.
- `exemplos/`: início, números, clientes, formulário e entrar. Abra no navegador; o botão de sol e lua alterna claro e escuro. **Negócio, pessoas e números são fictícios.**

## Créditos e uso

- Estilo Signature: Souza Tech, MIT.
- Forma (cartões, menu solto, pílulas, sombras): estilo de Matheus Mongarde, ZapFlow OS, MIT (`LICENSE-ZapFlow.txt`).
- Ícones: Lucide, ISC (`LICENSE-lucide.txt`).

Mantenha os avisos de licença ao copiar o CSS. Não use o nome nem o logo da Souza Tech ou do ZapFlow no seu produto.
