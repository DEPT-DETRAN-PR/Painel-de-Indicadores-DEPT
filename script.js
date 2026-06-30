/* ====================================================
   Portal de Indicadores — DIEDU / DETRAN-PR
   ==================================================== */

(function () {
  'use strict';

  /* ---------- Busca nos painéis ---------- */
  var search = document.getElementById('search');
  var grid = document.getElementById('grid');
  var emptyMsg = document.getElementById('empty');
  var countEl = document.getElementById('count');
  var cards = grid ? Array.prototype.slice.call(grid.querySelectorAll('.card')) : [];

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function atualizarBusca() {
    var termo = search.value.trim().toLowerCase();
    var visiveis = 0;

    cards.forEach(function (card) {
      var nome = (card.getAttribute('data-nome') || '').toLowerCase();
      var mostra = nome.indexOf(termo) !== -1;
      card.style.display = mostra ? '' : 'none';
      if (mostra) visiveis++;
    });

    if (emptyMsg) emptyMsg.hidden = visiveis !== 0;
    if (countEl) countEl.textContent = pad(visiveis) + (visiveis === 1 ? ' painel' : ' painéis');
  }

  if (search) {
    search.addEventListener('input', atualizarBusca);
  }

  /* ---------- Contador animado das métricas ---------- */
  function animarNumero(el) {
    var alvo = parseFloat(el.getAttribute('data-target')) || 0;
    var decimais = parseInt(el.getAttribute('data-decimals'), 10) || 0;
    var sufixo = el.getAttribute('data-suffix') || '';
    var duracao = 1100;
    var inicio = null;

    function passo(timestamp) {
      if (!inicio) inicio = timestamp;
      var progresso = Math.min((timestamp - inicio) / duracao, 1);
      // easing suave (easeOutCubic)
      var eased = 1 - Math.pow(1 - progresso, 3);
      var valor = alvo * eased;
      el.textContent = valor.toFixed(decimais).replace('.', ',') + sufixo;
      if (progresso < 1) {
        requestAnimationFrame(passo);
      } else {
        el.textContent = alvo.toFixed(decimais).replace('.', ',') + sufixo;
      }
    }
    requestAnimationFrame(passo);
  }

  var nums = Array.prototype.slice.call(document.querySelectorAll('.stat-num'));
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    // sem animação: mostra valor final direto
    nums.forEach(function (el) {
      var alvo = parseFloat(el.getAttribute('data-target')) || 0;
      var decimais = parseInt(el.getAttribute('data-decimals'), 10) || 0;
      var sufixo = el.getAttribute('data-suffix') || '';
      el.textContent = alvo.toFixed(decimais).replace('.', ',') + sufixo;
    });
  } else if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animarNumero(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    nums.forEach(function (el) { obs.observe(el); });
  } else {
    nums.forEach(animarNumero);
  }

})();