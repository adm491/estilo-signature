#!/usr/bin/env node
// gerar-tema.mjs — estilo Signature (Souza Tech, Nelson Filho, MIT). Sem dependências: Node 18+.
// Recebe as cores da marca e escreve o tema.css com os tokens --m-* (claro e escuro), com contraste AA garantido:
// texto >= 4,5:1 em todas as superfícies. O botão usa a cor da marca como ela é, em degradê, e a letra dele é escura
// ou branca, a que der para ler (só se nenhuma das duas servir o tom do botão escurece).
//   node gerar-tema.mjs "#D8B878" "#0B0B0D" "#F4F1EA" > tema.css      (principal, fundo, texto)
//   node gerar-tema.mjs "#2f9e44"                                       (só a principal: fundo claro e texto escuro padrão)
// Fundo escuro (ou texto mais claro que o fundo) = o tema escuro vira o padrão: use o data-theme que o arquivo indica.
const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const rgbHex = (c) => '#' + c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('');
const mistura = (a, b, t) => { const x = hexRgb(a), y = hexRgb(b); return rgbHex(x.map((v, i) => v + (y[i] - v) * t)); };
const luminancia = (h) => { const [r, g, b] = hexRgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contraste = (a, b) => { const [x, y] = [luminancia(a), luminancia(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
// leva "cor" na direção de "para" (preto ou branco) até ter o contraste pedido contra "fundo"
function ateContraste(cor, fundo, alvo, para) { for (let t = 0; t <= 1.0001; t += 0.02) { const c = mistura(cor, para, Math.min(1, t)); if (contraste(c, fundo) >= alvo) return c; } return para; }
const escurecePara = (cor, fundo, alvo = 4.5) => ateContraste(cor, fundo, alvo, '#000000');
const rgba = (h, a) => `rgba(${hexRgb(h).join(', ')}, ${a})`;
// claridade e saturação (HSL): o degradê do botão sobe a claridade sem lavar a cor
function hsl(h) { const [r, g, b] = hexRgb(h).map((v) => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1)), hh = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [hh * 60, s, l]; }
function deHsl(h, s, l) { const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, i = Math.floor(h / 60) % 6;
  const [r, g, b] = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][i]; return rgbHex([r + m, g + m, b + m].map((v) => v * 255)); }
const clareia = (cor, quanto) => { const [h, s, l] = hsl(mistura(cor, '#ffffff', quanto * 3)); return deHsl(h, Math.min(1, s * 1.12), l); };   // clareia para o branco e devolve um pouco da cor

// leva "cor" até ter contraste AA contra TODOS os fundos onde ela aparece (página, menu, cartão, rebaixo, hover...)
function legivel(cor, fundos, escuro, alvo = 4.5) {
  const para = escuro ? '#ffffff' : '#000000';
  for (let t = 0; t <= 1.0001; t += 0.02) { const c = mistura(cor, para, Math.min(1, t)); if (fundos.every((f) => contraste(c, f) >= alvo)) return c; }
  return para;
}
// Botão e item escolhido do menu: a cor da marca como ela é. Letra branca se der para ler; senão letra escura; senão o tom escurece.
function acaoDaMarca(P) {
  const tinta = mistura('#000000', P, 0.1);
  let acao = P, texto = '#ffffff';
  if (contraste(P, '#ffffff') < 4.5) { if (contraste(P, tinta) >= 4.5) texto = tinta; else acao = escurecePara(P, '#ffffff', 4.5); }
  // o alto do degradê: mais claro, sem perder a leitura da letra
  let hi = acao; for (const q of [0.11, 0.08, 0.05, 0.03]) { const c = clareia(acao, q); if (contraste(c, texto) >= 4.5) { hi = c; break; } }
  return { acao, texto, hi };
}
function modoDoTema(P, f, t, escuro) {
  // escuro: o fundo precisa deixar o texto claro com folga (cartão, hover e menu são um pouco mais claros que ele)
  if (escuro && contraste('#ffffff', f) < 8) f = ateContraste(f, '#ffffff', 8, '#000000');
  const sup = escuro ? mistura(f, '#ffffff', 0.04) : mistura(f, '#ffffff', 0.6);
  // fundo da marca quase igual ao cartão (ex.: branco): o fundo da página ganha um tom a mais para o cartão aparecer
  const fundo = !escuro && contraste(sup, f) < 1.04 ? mistura(f, t, 0.035) : f;
  const base = escuro ? '#ffffff' : t;
  const rebaixo = mistura(sup, base, escuro ? 0.06 : 0.05);
  const hover = mistura(sup, base, escuro ? 0.08 : 0.035);
  const lateral = escuro ? mistura(f, '#ffffff', 0.02) : mistura(fundo, '#ffffff', 0.35);
  // a "mesa": o painel grande que segura os cartões da primeira tela (mais claro que os cartões no escuro, mais escuro no claro)
  const mesa = escuro ? mistura(f, '#ffffff', 0.1) : mistura(fundo, t, 0.06);
  const acaoSuave = mistura(sup, P, escuro ? 0.2 : 0.1);
  const estado = escuro
    ? { ok: '#5fd9a0', 'ok-suave': '#15301f', alerta: '#ff9a4d', 'alerta-suave': '#33230f', erro: '#ff8790', 'erro-suave': '#3a1a1c', info: '#7aa2ff', 'info-suave': '#1b2742' }
    : { ok: '#17703a', 'ok-suave': '#e7f4ea', alerta: '#8a4b00', 'alerta-suave': '#fbefdc', erro: '#b3261e', 'erro-suave': '#fbe9e7', info: '#1d4ed8', 'info-suave': '#ebf3ff' };
  const superficies = [fundo, lateral, sup, rebaixo, hover, mesa];
  // texto principal: em todas as superfícies, nas faixas de estado e no item escolhido
  t = legivel(t, [...superficies, acaoSuave, estado['ok-suave'], estado['alerta-suave'], estado['erro-suave'], estado['info-suave']], escuro);
  const tinta = (q) => legivel(mistura(t, sup, q), superficies, escuro);
  for (const k of ['ok', 'alerta', 'erro', 'info']) estado[k] = legivel(estado[k], [...superficies, estado[k + '-suave']], escuro);
  const a = acaoDaMarca(P);
  return {
    fundo, lateral, superficie: sup, rebaixo, mesa,
    hover, linha: mistura(sup, base, escuro ? 0.1 : 0.09), 'linha-forte': mistura(sup, base, escuro ? 0.18 : 0.16),
    'tinta-1': t, 'tinta-2': tinta(0.36), 'tinta-3': tinta(0.46),
    acao: a.acao, 'acao-hi': a.hi, 'acao-hover': mistura(a.acao, '#000000', 0.1), 'acao-texto': a.texto, 'acao-suave': acaoSuave,
    acento: legivel(P, [...superficies, acaoSuave], escuro), foco: rgba(P, escuro ? 0.5 : 0.35),
    // gráficos (meia-lua, pílula, colunas): degradê da marca, do tom mais fechado ao mais claro
    'graf-a': mistura(a.acao, '#000000', 0.1), 'graf-b': a.hi, 'graf-trilho': mistura(sup, base, escuro ? 0.09 : 0.08),
    ...estado, perigo: '#b42318',
    'sombra-card': escuro ? 'inset 0 1px 0 rgba(255, 255, 255, .04), 0 10px 30px rgba(0, 0, 0, .35)' : `0 1px 1px ${rgba(t, 0.03)}, 0 8px 24px ${rgba(t, 0.05)}`,
    'sombra-elevada': escuro ? '0 16px 36px -10px rgba(0, 0, 0, .6)' : `0 12px 30px -10px ${rgba(t, 0.16)}`,
    'sombra-flutuante': escuro ? '0 18px 42px -8px rgba(0, 0, 0, .75)' : `0 16px 40px -10px ${rgba(t, 0.3)}`,
    veu: escuro ? 'rgba(0, 0, 0, .6)' : rgba(t, 0.42),
  };
}
// fundo claro com um tom da marca (o "creme" do dourado): mistura a cor da marca no branco sem escurecer a página
function fundoClaroDaMarca(P) { let f = '#ffffff'; for (let q = 0.02; q <= 0.2001; q += 0.02) { const c = mistura('#ffffff', P, q); if (luminancia(c) < 0.86) break; f = c; } return f; }
// Paleta da marca: tema claro e escuro. Se o fundo da marca já é escuro, o escuro é o dele e vira o padrão.
function paletaDaMarca(cores) {
  const P = cores.principal, F = cores.fundo, T = cores.texto;
  // fundo escuro, ou texto mais claro que o fundo (a marca desenhou um tema escuro)
  const fundoEscuro = luminancia(F) < 0.2 || luminancia(T) > luminancia(F);
  const claro = fundoEscuro ? modoDoTema(P, fundoClaroDaMarca(P), '#141416', false) : modoDoTema(P, F, T, false);
  const escuro = fundoEscuro ? modoDoTema(P, F, T, true) : modoDoTema(P, mistura('#0b0b0d', P, 0.04), '#f4f1ea', true);
  return { claro, escuro, padrao: fundoEscuro ? 'dark' : 'light' };
}
const tokens = (m, recuo = '  ') => Object.entries(m).map(([k, v]) => `${recuo}--m-${k}: ${v};`).join('\n');
export function temaCss(cores) {
  const p = paletaDaMarca(cores);
  return `/* tema.css gerado pelo gerar-tema.mjs (estilo Signature). Marca: principal ${cores.principal}, fundo ${cores.fundo}, texto ${cores.texto}.
   Tema padrão: data-theme="${p.padrao}". Botão: letra ${p.claro['acao-texto']} sobre ${p.claro.acao}, contraste ${contraste(p.claro.acao, p.claro['acao-texto']).toFixed(2)}:1. */
:root, [data-theme='light'] {
${tokens(p.claro)}
}
[data-theme='dark'] {
${tokens(p.escuro)}
}
`;
}
export { paletaDaMarca, contraste, luminancia, mistura };
const HEX = /^#[0-9a-fA-F]{6}$/;
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) {
  const [principal, fundo = '#f7f8fa', texto = '#16181d'] = process.argv.slice(2);
  if (![principal, fundo, texto].every((c) => HEX.test(c || ''))) { console.error('Uso: node gerar-tema.mjs "#rrggbb" ["#fundo" "#texto"]  (cores com 6 dígitos)'); process.exit(1); }
  process.stdout.write(temaCss({ principal, fundo, texto }));
}
