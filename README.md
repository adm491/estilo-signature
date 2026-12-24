# Estilo Signature

Skill para Claude Code, Codex e outras IAs que aplica em qualquer sistema o estilo **Signature**, da Souza Tech: o painel veste as cores da marca de quem usa, com contraste garantido por conta, saudação e números grandes em serifa, painéis com gráfico e um número que manda em cada tela. É o mesmo visual do painel da Souza Tech.

![Minha mesa no tema escuro](previews/inicio-escuro.png)

| Claro | Outra marca |
|---|---|
| ![Minha mesa no tema claro](previews/inicio-claro.png) | ![A mesma tela com marca azul](previews/inicio-azul.png) |
| ![Clientes](previews/clientes-claro.png) | ![Meus números](previews/numeros-escuro.png) |

Telas de exemplo: negócio, pessoas e números são fictícios.

**Estilo e licença da Souza Tech (Nelson Filho).** Licença MIT: veja `LICENSE`.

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

`tema.css`, `forma.css`, `signature.css`, `pecas.css`, `numeros.css`, `mesa.css`. Carregue também as fontes Plus Jakarta Sans e Playfair Display (600 e 700).

## O que tem de diferente

- **Cores da marca com conta feita.** Você passa a cor principal (e, se quiser, fundo e texto); o gerador devolve tema claro e escuro com texto sempre legível (4,5:1 ou mais) e botão em degradê da marca com a letra que dá para ler (escura no dourado, branca no azul).
- **Um número manda.** Cada tela tem um número herói; o resto é apoio.
- **Saudação e números grandes em serifa**, com algarismos alinhados.
- **Primeira tela ("Minha mesa"):** saudação, o que pede você primeiro, o número que manda com o fio dos próximos 14 dias, quatro painéis com gráfico (meia-lua, colunas, pílula) e a lista do que pede atenção.
- **Tela de números do dono:** frase do pulso, vendido contra o mês passado até o mesmo dia, projeção, o que precisa de atenção agora, sobrou no mês, mapa de calor, próximos 14 dias.
- **Honestidade:** onde falta dado a tela diz "sem dados".
- **Feito para quem não é de computador:** alvos de toque grandes, foco bem visível, janela que só fecha no X.

## O que vem

- `skill/estilo-signature/assets/css/`: `forma.css`, `signature.css`, `pecas.css`, `numeros.css`, `mesa.css`.
- `assets/gerar-tema.mjs`: cores da marca viram `tema.css` (Node 18+, sem dependências).
- `assets/casca.js`: menu lateral solto com contador e cartão do usuário, barra de cima (data, claro e escuro, Sair) e gaveta no celular, para quem não usa React.
- `assets/icones/` e `assets/icones.js`: 47 ícones em SVG (Lucide, licença ISC).
- `references/`: padrões de composição, índice de classes e mapa de ícones.
- `exemplos/`: Minha mesa (início), clientes, números, formulário e entrar. Abra no navegador; o botão de sol e lua alterna claro e escuro. **Negócio, pessoas e números são fictícios.**

## Licença

Estilo Signature: Souza Tech (Nelson Filho), licença MIT (`LICENSE`).

O Signature foi desenvolvido a partir do estilo do ZapFlow OS, de Matheus Mongarde, e usa os ícones do Lucide. Os avisos que essas licenças pedem estão em `skill/estilo-signature/AVISOS-DE-TERCEIROS.md`; mantenha-os ao copiar o CSS. Não use o nome nem o logo da Souza Tech no seu produto.
