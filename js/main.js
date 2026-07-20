/* ====================================================
   Portal de Indicadores - DIEDU / DETRAN-PR
   ==================================================== */

(function () {
  'use strict';

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Busca de dashboards ---------- */
  var searchInput = document.getElementById('dashboard-search');
  var grid = document.getElementById('dashboard-grid');
  var emptyMsg = document.getElementById('portal-empty');
  var cards = grid ? Array.prototype.slice.call(grid.querySelectorAll('.card')) : [];

  function filtrarDashboards() {
    var termo = searchInput.value.trim().toLowerCase();
    var visiveis = 0;

    cards.forEach(function (card) {
      var nome = (card.getAttribute('data-nome') || '').toLowerCase();
      var mostra = nome.indexOf(termo) !== -1;
      card.style.display = mostra ? '' : 'none';
      if (mostra) visiveis++;
    });

    if (emptyMsg) emptyMsg.hidden = visiveis !== 0;
  }

  if (searchInput) {
    searchInput.addEventListener('input', filtrarDashboards);
  }

  /* ---------- Revelação ao rolar (fade + slide nativos) ----------
     Usa IntersectionObserver puro: cada elemento só entra na lista de
     revelação depois que o JS já rodou (progressive enhancement: se o
     script falhar, nada fica escondido) e o observer resolve sozinho o
     caso de já abrir a página direto numa âncora (ex.: index.html#portal),
     porque ele mede a posição real na tela, não uma posição de scroll
     "lembrada" por alguma lib. */
  if (!prefersReduced && 'IntersectionObserver' in window) {
    var revealEls = [];

    function preparar(lista, atraso) {
      Array.prototype.slice.call(lista).forEach(function (el, index) {
        el.classList.add('reveal');
        el.style.transitionDelay = (index * atraso).toFixed(2) + 's';
        revealEls.push(el);
      });
    }

    preparar(document.querySelectorAll('.hero-content > *'), 0.1);
    preparar(document.querySelectorAll('.hero-preview'), 0);
    preparar(document.querySelectorAll('.section-header, .portal-search'), 0.06);

    document.querySelectorAll('.story-section').forEach(function (section) {
      preparar(
        section.querySelectorAll('h2, .story-text, .story-highlight'),
        0.06
      );
      preparar(section.querySelectorAll('.story-image'), 0);
    });

    if (cards.length) {
      preparar(cards, 0.08);
    }

    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }
})();
