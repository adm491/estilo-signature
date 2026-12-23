/* casca.js — menu lateral solto, gaveta no celular e tema claro/escuro do estilo Signature (Souza Tech, MIT).
   Forma do menu derivada do estilo de Matheus Mongarde (ZapFlow OS, MIT; LICENSE-ZapFlow.txt). Ícones: Lucide (ISC).
   Só aparência: não chama servidor nenhum. Carregue no <head>, depois de icones.js e do seu menu:
     window.SG_MENU = { nome: 'Minha Loja', curto: 'ML', logo: '/logo.png' (opcional), padrao: 'light' | 'dark',
       grupos: [{ titulo: 'Dia a dia', itens: [{ rotulo: 'Vender', href: '/vender.html', icone: 'shopping-cart' }] }] };
   <script src="casca.js" data-menu="nao"> = página sem menu (ex.: tela de entrar). */
(function () {
  'use strict';
  var raiz = document.documentElement, E = window.SG_MENU || {}, IC = window.SG_ICONES || {};
  var eu = document.currentScript, semMenu = !!(eu && eu.getAttribute('data-menu') === 'nao');
  var ler = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var grava = function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* aba privada: só não guarda */ } };

  // tema antes de desenhar (sem piscar)
  var salvo = ler('sg-tema');
  raiz.setAttribute('data-theme', salvo === 'dark' || salvo === 'light' ? salvo : (E.padrao === 'dark' ? 'dark' : 'light'));
  function tema(t) {
    raiz.setAttribute('data-theme', t); grava('sg-tema', t);
    var bs = document.querySelectorAll('.m-tema button');
    for (var i = 0; i < bs.length; i++) { var on = bs[i].getAttribute('data-tema') === t; bs[i].classList.toggle('on', on); bs[i].setAttribute('aria-pressed', on ? 'true' : 'false'); }
  }
  function el(tag, cls, texto) { var x = document.createElement(tag); if (cls) x.className = cls; if (texto) x.textContent = texto; return x; }
  // o SVG vem do arquivo de ícones do pacote (nunca de dado digitado por usuário)
  function icone(nome) { var s = el('span'); s.innerHTML = IC[nome] || ''; return s.firstElementChild || document.createTextNode(''); }

  function marcaAtual(nav) {
    var aqui = location.pathname.replace(/\/index\.html$/, '/'), hash = location.hash, links = nav.querySelectorAll('a.m-item'), melhor = null, nota = -1;
    for (var i = 0; i < links.length; i++) {
      var u = new URL(links[i].href, location.href);
      if (u.pathname.replace(/\/index\.html$/, '/') !== aqui) continue;
      var n = u.hash ? (u.hash === hash ? 2 : -1) : (hash ? 0 : 1);
      if (n > nota) { nota = n; melhor = links[i]; }
    }
    for (var j = 0; j < links.length; j++) { if (links[j] === melhor && nota >= 0) links[j].setAttribute('aria-current', 'page'); else links[j].removeAttribute('aria-current'); }
  }

  function montaMenu() {
    var lado = el('aside', 'm-lateral'); lado.setAttribute('aria-label', 'Menu');
    var fechar = el('button', 'm-menu-fechar'); fechar.type = 'button'; fechar.setAttribute('aria-label', 'Fechar o menu'); fechar.appendChild(icone('x')); lado.appendChild(fechar);
    var marca = el('a', 'm-marca'); marca.href = E.inicio || '/';
    if (E.logo) { var im = el('img', 'm-marca-logo'); im.src = E.logo; im.alt = ''; marca.appendChild(im); }
    else marca.appendChild(el('span', 'm-marca-sigla', String(E.curto || E.nome || '·').trim().slice(0, 2).toUpperCase()));
    var nm = el('span', 'm-marca-nome'); nm.appendChild(el('small', '', E.sobre || 'Sistema')); nm.appendChild(el('b', '', E.nome || '')); marca.appendChild(nm); lado.appendChild(marca);
    var nav = el('nav'); nav.setAttribute('aria-label', 'Telas do sistema');
    (E.grupos || []).forEach(function (g) {
      if (g.titulo) nav.appendChild(el('p', 'm-grupo', g.titulo));
      (g.itens || []).forEach(function (it) {
        var a = el('a', 'm-item'); a.href = it.href; a.appendChild(icone(it.icone)); a.appendChild(el('span', '', it.rotulo));
        if (it.fora) { a.target = '_blank'; a.rel = 'noopener'; var f = icone('external-link'); if (f.classList) f.classList.add('m-fora'); a.appendChild(f); }
        nav.appendChild(a);
      });
    });
    lado.appendChild(nav);
    var pe = el('div', 'm-pe'), t = el('div', 'm-tema'); t.setAttribute('role', 'group'); t.setAttribute('aria-label', 'Tema');
    [['light', 'sun', 'Tema claro'], ['dark', 'moon', 'Tema escuro']].forEach(function (x) {
      var b = el('button'); b.type = 'button'; b.setAttribute('data-tema', x[0]); b.setAttribute('aria-label', x[2]); b.title = x[2];
      b.appendChild(icone(x[1])); b.addEventListener('click', function () { tema(x[0]); }); t.appendChild(b);
    });
    pe.appendChild(t); if (E.rodape) pe.appendChild(el('p', 'm-selo', E.rodape)); lado.appendChild(pe);

    var fundo = el('div', 'm-menu-fundo'), abrir = el('button', 'm-menu-abrir'); abrir.type = 'button'; abrir.setAttribute('aria-label', 'Abrir o menu');
    abrir.appendChild(icone('menu')); abrir.appendChild(el('span', '', 'Menu'));
    var abre = function (sim) { document.body.classList.toggle('m-menu-aberto', sim); abrir.setAttribute('aria-expanded', sim ? 'true' : 'false'); };
    abrir.addEventListener('click', function () { abre(true); }); fechar.addEventListener('click', function () { abre(false); }); fundo.addEventListener('click', function () { abre(false); });
    nav.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) abre(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') abre(false); });
    document.body.insertBefore(fundo, document.body.firstChild); document.body.insertBefore(lado, document.body.firstChild);
    var topo = document.querySelector('body > header.topo');
    if (topo) topo.insertBefore(abrir, topo.firstChild); else { abrir.classList.add('m-solto'); document.body.appendChild(abrir); }
    document.body.classList.add('m-com-lateral'); marcaAtual(nav);
    window.addEventListener('hashchange', function () { marcaAtual(nav); });
  }

  function monta() {
    // <span data-icone="wallet"></span> no HTML vira o ícone
    var xs = document.querySelectorAll('[data-icone]');
    for (var i = 0; i < xs.length; i++) { var ic = icone(xs[i].getAttribute('data-icone')); if (ic.nodeType === 1) xs[i].replaceWith(ic); }
    if (!semMenu && E.grupos) montaMenu();
    tema(raiz.getAttribute('data-theme'));
  }
  window.SG_TEMA = tema;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', monta); else monta();
})();
