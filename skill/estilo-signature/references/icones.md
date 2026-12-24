# Ícones

Todos do [Lucide](https://lucide.dev) (licença ISC, `LICENSE-lucide.txt`). O pacote traz os 47 abaixo em `assets/icones/*.svg` e juntos em `assets/icones.js` (`window.SG_ICONES`). Precisa de outro? Pegue no Lucide com o mesmo traço; não misture com outra família.

## Tamanhos

- Menu, botão e texto: 18px, traço 1.9 (classe `.m-i`).
- Dentro do quadradinho do atalho (`.m-ico`, 42px): 18px.
- Seta do atalho e tema: 16px.
- Sempre `stroke="currentColor"`: o ícone herda a cor do texto. Ícone decorativo leva `aria-hidden="true"`; botão só com ícone leva `aria-label`.

## Como usar

- Sem framework: `<span data-icone="wallet"></span>` (o `casca.js` troca pelo SVG) ou cole o SVG.
- React: `lucide-react`, `<Wallet size={18} strokeWidth={1.9} />`. O nome do componente é o do arquivo em PascalCase.
- No menu: `icone: 'wallet'` no item do `SG_MENU`.

## Lista

| Ícone | Quando usar |
|---|---|
| `arrow-up` | subiu |
| `arrow-up-right` | seta do atalho |
| `bed-double` | quartos |
| `bot` | atendente de IA |
| `calendar-check` | reserva confirmada |
| `calendar-days` | agenda, data |
| `chart-line` | números, relatórios |
| `chevron-left` | voltar |
| `circle-check` | feito, ok |
| `clipboard-list` | lista, tarefas |
| `download` | baixar, instalar |
| `external-link` | abre em outra aba |
| `file-signature` | contrato |
| `hand-coins` | crediário, a receber |
| `headset` | suporte |
| `heart-handshake` | pós-venda, relacionamento |
| `key-round` | senha, acesso |
| `layout-dashboard` | início, painel |
| `log-out` | sair |
| `megaphone` | campanha, aviso |
| `menu` | abrir o menu |
| `message-circle` | WhatsApp, conversa |
| `moon` | tema escuro |
| `package` | produtos, estoque |
| `palette` | aparência |
| `pen-tool` | assinatura |
| `plug` | integrações |
| `receipt` | recibo |
| `receipt-text` | nota, comprovante |
| `search` | buscar |
| `settings` | configurações |
| `shopping-bag` | pedidos, sacola |
| `shopping-cart` | vender |
| `sparkles` | novidade |
| `store` | loja online |
| `sun` | tema claro |
| `user-check` | equipe, permissões |
| `users-round` | clientes |
| `wallet` | caixa |
| `x` | fechar |

Da primeira tela e da lista de clientes (1.1.0): `house` (Minha mesa), `zap` (conversas, WhatsApp), `circle-dollar-sign` (a receber), `clock` (vencimentos), `triangle-alert` (em atraso), `check` (confirmar), `chevron-right` (seta de painel e de linha).
