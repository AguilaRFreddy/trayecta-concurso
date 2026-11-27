/* ==========================================================================
   TRAYECTA — Presentación del Concurso (12 Diapositivas)
   Motor de escalado 1280x720, navegación y animaciones GSAP 3
   ========================================================================== */

(function () {
  'use strict';

  const canvas = document.getElementById('deck-canvas');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;
  const counterEl = document.getElementById('hud-counter');
  const progressBar = document.getElementById('progress-bar');
  const overviewModal = document.getElementById('overview-modal');
  const overviewGrid = document.getElementById('overview-grid');

  let current = 0;
  let activeTl = null;

  /* ----------------------------------------------------------------------
     Escalado responsivo del lienzo 1280x720
     ---------------------------------------------------------------------- */
  function fitCanvas() {
    if (!canvas) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / 1280, vh / 720);
    canvas.style.transform = `scale(${scale})`;
  }

  window.addEventListener('resize', fitCanvas);
  fitCanvas();

  /* ----------------------------------------------------------------------
     Animación GSAP 3 por diapositiva
     ---------------------------------------------------------------------- */
  function prepareSvgLines(slideEl) {
    const lines = slideEl.querySelectorAll('svg .anim-line[data-role="content"]');
    lines.forEach((line) => {
      const x1 = parseFloat(line.getAttribute('x1')) || 0;
      const y1 = parseFloat(line.getAttribute('y1')) || 0;
      const x2 = parseFloat(line.getAttribute('x2')) || 0;
      const y2 = parseFloat(line.getAttribute('y2')) || 0;
      const len = Math.hypot(x2 - x1, y2 - y1);
      line.style.strokeDasharray = `${len}`;
      line.style.strokeDashoffset = `${len}`;
      line.dataset.len = String(len);
    });
    return lines;
  }

  function animateSlide(slideEl) {
    if (!window.gsap) return;

    if (activeTl) {
      activeTl.kill();
      activeTl = null;
    }

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const accentBar = slideEl.querySelector('[data-role="accent-bar"]');
    const chromeTop = slideEl.querySelectorAll('[data-role="chrome-top"]');
    const chromeFoot = slideEl.querySelectorAll('[data-role="chrome-foot"]');
    const title = slideEl.querySelectorAll('[data-role="slide-title"]');
    const subtitle = slideEl.querySelectorAll('[data-role="slide-subtitle"]');
    const footnote = slideEl.querySelectorAll('[data-role="footnote"]');
    const contentBoxes = slideEl.querySelectorAll('.sh-rect[data-role="content"]');
    const ellipses = slideEl.querySelectorAll('.sh-ellipse[data-role="content"]');
    const contentLines = prepareSvgLines(slideEl);
    const counters = slideEl.querySelectorAll('.count-up');

    if (reduceMotion) {
      contentLines.forEach((l) => { l.style.strokeDashoffset = '0'; });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    activeTl = tl;

    // 1. Barra lateral naranja
    if (accentBar) {
      tl.fromTo(
        accentBar,
        { scaleY: 0, transformOrigin: 'top center' },
        { scaleY: 1, duration: 0.45, ease: 'power4.out' },
        0
      );
    }

    // 2. Encabezado y pie de página
    if (chromeTop.length) {
      tl.fromTo(chromeTop, { y: -8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3, stagger: 0.04 }, 0.04);
    }
    if (chromeFoot.length) {
      tl.fromTo(chromeFoot, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.08);
    }

    // 3. Título y subtítulo
    if (title.length) {
      tl.fromTo(title, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45 }, 0.08);
    }
    if (subtitle.length) {
      tl.fromTo(subtitle, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4 }, 0.16);
    }

    // 4. Bloques de contenido (tarjetas, textos, barras)
    if (contentBoxes.length) {
      tl.fromTo(
        contentBoxes,
        { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.42, stagger: 0.032 },
        0.18
      );
    }

    // 5. Nodos circulares
    if (ellipses.length) {
      tl.fromTo(
        ellipses,
        { scale: 0.35, autoAlpha: 0, transformOrigin: 'center center' },
        { scale: 1, autoAlpha: 1, duration: 0.4, stagger: 0.05, ease: 'back.out(1.8)' },
        0.24
      );
    }

    // 6. Líneas y flechas conectoras SVG
    if (contentLines.length) {
      tl.fromTo(
        contentLines,
        { strokeDashoffset: (i, el) => Number(el.dataset.len || 0), autoAlpha: 0.2 },
        { strokeDashoffset: 0, autoAlpha: 1, duration: 0.55, stagger: 0.045, ease: 'power2.inOut' },
        0.28
      );
    }

    // 7. Contadores numéricos (78 en lámina 02, ≈15 en lámina 09)
    counters.forEach((el) => {
      const target = Number(el.dataset.to) || 0;
      const prefix = el.dataset.prefix || '';
      const obj = { val: 0 };
      el.textContent = prefix + '0';
      tl.to(
        obj,
        {
          val: target,
          duration: 0.9,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = prefix + Math.round(obj.val);
          }
        },
        0.32
      );
    });

    // 8. Nota de referencia inferior
    if (footnote.length) {
      tl.fromTo(footnote, { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.35 }, 0.38);
    }
  }

  /* ----------------------------------------------------------------------
     Navegación y UI
     ---------------------------------------------------------------------- */
  function updateHUD() {
    const num = String(current + 1).padStart(2, '0');
    const tot = String(totalSlides).padStart(2, '0');
    if (counterEl) counterEl.innerHTML = `<span>${num}</span> / ${tot}`;
    if (progressBar) progressBar.style.width = `${((current + 1) / totalSlides) * 100}%`;
    document.querySelectorAll('.ov-card').forEach((c, idx) => {
      c.classList.toggle('is-current', idx === current);
    });
  }

  function goTo(index) {
    const next = (index + totalSlides) % totalSlides;
    if (next === current && slides[current].classList.contains('is-active')) return;
    slides[current].classList.remove('is-active');
    current = next;
    slides[current].classList.add('is-active');
    updateHUD();
    animateSlide(slides[current]);
  }

  function nextSlide() { goTo(current + 1); }
  function prevSlide() { goTo(current - 1); }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  function buildOverview() {
    if (!overviewGrid || !window.SLIDE_TITLES) return;
    overviewGrid.innerHTML = window.SLIDE_TITLES.map((t, i) => `
      <button class="ov-card${i === current ? ' is-current' : ''}" data-idx="${i}">
        <span class="ov-card-num">DIAPOSITIVA ${String(i + 1).padStart(2, '0')}</span>
        <div class="ov-card-title">${t}</div>
      </button>
    `).join('');
    overviewGrid.querySelectorAll('.ov-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeOverview();
        goTo(Number(btn.dataset.idx));
      });
    });
  }

  function openOverview() {
    buildOverview();
    overviewModal.classList.add('is-open');
    overviewModal.setAttribute('aria-hidden', 'false');
  }

  function closeOverview() {
    overviewModal.classList.remove('is-open');
    overviewModal.setAttribute('aria-hidden', 'true');
  }

  function toggleOverview() {
    if (overviewModal.classList.contains('is-open')) closeOverview();
    else openOverview();
  }

  /* ----------------------------------------------------------------------
     Impresión / Exportación PDF 16:9
     ---------------------------------------------------------------------- */
  function prepareForPrint() {
    closeOverview();
    if (activeTl) {
      activeTl.kill();
      activeTl = null;
    }
    slides.forEach((slideEl) => {
      slideEl.querySelectorAll('.count-up').forEach((el) => {
        if (el.dataset.to) {
          el.textContent = (el.dataset.prefix || '') + el.dataset.to;
        }
      });
      slideEl.querySelectorAll('svg .anim-line').forEach((line) => {
        line.style.strokeDashoffset = '0';
        line.style.opacity = '1';
      });
      slideEl.querySelectorAll('.sh-rect, .sh-ellipse').forEach((el) => {
        el.style.opacity = '1';
        el.style.visibility = 'visible';
        el.style.transform = 'none';
      });
    });
  }

  window.addEventListener('beforeprint', prepareForPrint);

  // Botones HUD
  document.getElementById('btn-prev').addEventListener('click', prevSlide);
  document.getElementById('btn-next').addEventListener('click', nextSlide);
  document.getElementById('btn-overview').addEventListener('click', toggleOverview);
  document.getElementById('btn-close-overview').addEventListener('click', closeOverview);
  document.getElementById('btn-full').addEventListener('click', toggleFullscreen);
  document.getElementById('btn-print').addEventListener('click', () => {
    prepareForPrint();
    setTimeout(() => window.print(), 60);
  });

  // Teclado
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeOverview();
      return;
    }
    if (overviewModal.classList.contains('is-open')) return;

    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      prevSlide();
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(totalSlides - 1);
    } else if (e.key.toLowerCase() === 'g') {
      e.preventDefault();
      toggleOverview();
    } else if (e.key.toLowerCase() === 'f') {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.key.toLowerCase() === 'p') {
      e.preventDefault();
      prepareForPrint();
      setTimeout(() => window.print(), 60);
    }
  });

  // Gestos táctiles
  let touchX = null;
  document.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches.length === 1) touchX = e.touches[0].clientX;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (touchX === null || !e.changedTouches || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
    touchX = null;
  }, { passive: true });

  // Inicio
  updateHUD();
  animateSlide(slides[0]);
})();
