/* ==========================================================================
   TRAYECTA — Presentación del Concurso (12 Diapositivas) · v2
   Motor de escalado 1280x720, navegación, entrada GSAP 3 y animaciones
   ambientales sutiles mientras se mantiene cada diapositiva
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
  let ambientItems = [];
  let ambientNodes = [];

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
     Limpieza de animaciones ambientales
     ---------------------------------------------------------------------- */
  function stopAmbient() {
    ambientItems.forEach((tw) => {
      if (tw && tw.kill) tw.kill();
    });
    ambientItems = [];
    ambientNodes.forEach((n) => {
      if (n && n.parentNode) n.parentNode.removeChild(n);
    });
    ambientNodes = [];
  }

  function addAmbientDot(svgLayer, r, fill, opacity) {
    if (!svgLayer) return null;
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('r', String(r));
    c.setAttribute('fill', fill);
    c.setAttribute('opacity', String(opacity));
    c.classList.add('ambient-dot');
    svgLayer.appendChild(c);
    ambientNodes.push(c);
    return c;
  }

  /* ----------------------------------------------------------------------
     Animaciones ambientales sutiles por diapositiva (v2)
     ---------------------------------------------------------------------- */
  function startAmbient(slideIndex, slideEl) {
    stopAmbient();
    if (!window.gsap) return;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const svg = slideEl.querySelector('.sh-svg-layer');

    // 01. PORTADA: pulso sereno en nodos + partículas recorriendo las 3 rutas
    if (slideIndex === 0) {
      const ellipses = slideEl.querySelectorAll('.sh-ellipse[data-role="content"]');
      if (ellipses.length) {
        ambientItems.push(
          gsap.to(ellipses, {
            scale: 1.15,
            duration: 2.6,
            stagger: 0.45,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }

      if (svg) {
        const branches = [
          [{ x: 870.7, y: 352.3 }, { x: 984.0, y: 211.2 }, { x: 1073.3, y: 211.2 }, { x: 1185.6, y: 352.3 }],
          [{ x: 870.7, y: 352.3 }, { x: 984.0, y: 351.3 }, { x: 1073.3, y: 351.4 }, { x: 1185.6, y: 352.3 }],
          [{ x: 870.7, y: 352.3 }, { x: 984.0, y: 491.5 }, { x: 1073.3, y: 491.5 }, { x: 1185.6, y: 352.3 }]
        ];
        branches.forEach((pts, bi) => {
          const dot = addAmbientDot(svg, 4.5, '#F05A19', 0);
          const tl = gsap.timeline({ repeat: -1, delay: bi * 1.1, repeatDelay: 0.9 });
          tl.set(dot, { attr: { cx: pts[0].x, cy: pts[0].y }, opacity: 0 })
            .to(dot, { opacity: 0.85, duration: 0.35 })
            .to(dot, { attr: { cx: pts[1].x, cy: pts[1].y }, duration: 1.2, ease: 'sine.inOut' }, '<')
            .to(dot, { attr: { cx: pts[2].x, cy: pts[2].y }, duration: 0.7, ease: 'none' })
            .to(dot, { attr: { cx: pts[3].x, cy: pts[3].y, fill: '#FFFFFF' }, duration: 1.2, ease: 'sine.inOut' })
            .to(dot, { opacity: 0, duration: 0.35 }, '-=0.35');
          ambientItems.push(tl);
        });
      }
      return;
    }

    // 02. EL PROBLEMA: puntos naranjas respiran + flujo hacia "78 estudios"
    if (slideIndex === 1) {
      const dots = slideEl.querySelectorAll('.sh-ellipse[data-role="content"]');
      if (dots.length) {
        ambientItems.push(
          gsap.to(dots, {
            scale: 1.22,
            duration: 2.2,
            stagger: 0.55,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }
      if (svg) {
        const flowDot = addAmbientDot(svg, 4, '#F05A19', 0);
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 });
        tl.set(flowDot, { attr: { cx: 754, cy: 379.2 }, opacity: 0 })
          .to(flowDot, { opacity: 0.85, duration: 0.25 })
          .to(flowDot, { attr: { cx: 806, cy: 379.2 }, duration: 1.2, ease: 'power1.inOut' }, '<')
          .to(flowDot, { opacity: 0, duration: 0.25 }, '-=0.2');
        ambientItems.push(tl);
      }
      const card78 = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).find(
        (el) => el.style.background && el.style.background.toUpperCase().includes('FFF0E7')
      );
      if (card78) {
        ambientItems.push(
          gsap.to(card78, {
            boxShadow: '0 8px 26px rgba(240, 90, 25, 0.14)',
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }
      return;
    }

    // 03. LA SOLUCIÓN: oleada sutil en 01 PERFILA → 02 RECOMIENDA → 03 ANALIZA
    if (slideIndex === 2) {
      const cards = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).filter(
        (el) => parseFloat(el.style.width) > 300 && parseFloat(el.style.height) > 200
      );
      if (cards.length) {
        ambientItems.push(
          gsap.to(cards, {
            y: -3,
            boxShadow: '0 8px 24px rgba(28, 38, 51, 0.08)',
            duration: 2.6,
            stagger: { each: 0.9, repeat: -1, yoyo: true },
            ease: 'sine.inOut'
          })
        );
      }
      const arrows = slideEl.querySelectorAll('svg .anim-line[data-role="content"]');
      if (arrows.length) {
        ambientItems.push(
          gsap.to(arrows, {
            x: 3,
            opacity: 0.75,
            duration: 1.8,
            stagger: 0.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }
      return;
    }

    // 04. PERFILAMIENTO: respiración suave en H1–H4 + acento en H4 cada unidad
    if (slideIndex === 3) {
      const cards = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).filter(
        (el) => parseFloat(el.style.width) > 260 && parseFloat(el.style.height) > 240
      );
      if (cards.length) {
        ambientItems.push(
          gsap.to(cards, {
            y: -3,
            duration: 2.5,
            stagger: { each: 0.7, repeat: -1, yoyo: true },
            ease: 'sine.inOut'
          })
        );
      }
      return;
    }

    // 05. EXPERIENCIA DEL ESTUDIANTE: dos puntos recorren Perfil A (naranja) y Perfil B (teal) hasta Evaluación
    if (slideIndex === 4 && svg) {
      const dotA = addAmbientDot(svg, 4.5, '#F05A19', 0);
      const tlA = gsap.timeline({ repeat: -1, repeatDelay: 0.8 });
      tlA.set(dotA, { attr: { cx: 394, cy: 307.2 }, opacity: 0 })
        .to(dotA, { opacity: 0.85, duration: 0.35 })
        .to(dotA, { attr: { cx: 993.6, cy: 307.2 }, duration: 3.0, ease: 'none' }, '<')
        .to(dotA, { attr: { cx: 1042, cy: 387.8 }, duration: 0.9, ease: 'sine.inOut' })
        .to(dotA, { opacity: 0, duration: 0.3 }, '-=0.25');
      ambientItems.push(tlA);

      const dotB = addAmbientDot(svg, 4.5, '#187D71', 0);
      const tlB = gsap.timeline({ repeat: -1, delay: 1.2, repeatDelay: 0.8 });
      tlB.set(dotB, { attr: { cx: 394, cy: 469.4 }, opacity: 0 })
        .to(dotB, { opacity: 0.85, duration: 0.35 })
        .to(dotB, { attr: { cx: 993.6, cy: 469.4 }, duration: 3.0, ease: 'none' }, '<')
        .to(dotB, { attr: { cx: 1042, cy: 387.8 }, duration: 0.9, ease: 'sine.inOut' })
        .to(dotB, { opacity: 0, duration: 0.3 }, '-=0.25');
      ambientItems.push(tlB);
      return;
    }

    // 06. MOTOR HÍBRIDO: flecha central con flujo suave + brillo sutil en tarjeta 02
    if (slideIndex === 5) {
      const arrow = slideEl.querySelector('svg .anim-line[data-role="content"]');
      if (arrow) {
        ambientItems.push(
          gsap.to(arrow, {
            x: 4,
            duration: 1.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }
      const darkCard = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).find(
        (el) => el.style.background && el.style.background.toUpperCase().includes('141B25')
      );
      if (darkCard) {
        ambientItems.push(
          gsap.to(darkCard, {
            boxShadow: '0 10px 30px rgba(240, 90, 25, 0.16)',
            duration: 3.0,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }
      return;
    }

    // 07. ARQUITECTURA: pulsos de sincronización ETL por las flechas hacia Power BI
    if (slideIndex === 6 && svg) {
      const syncDot = addAmbientDot(svg, 4.2, '#F05A19', 0);
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.0 });
      tl.set(syncDot, { attr: { cx: 416, cy: 382.1 }, opacity: 0 })
        .to(syncDot, { opacity: 0.9, duration: 0.2 })
        .to(syncDot, { attr: { cx: 462, cy: 382.1 }, duration: 0.75, ease: 'power1.inOut' }, '<')
        .to(syncDot, { opacity: 0, duration: 0.2 })
        .set(syncDot, { attr: { cx: 816, cy: 382.1 } })
        .to(syncDot, { opacity: 0.9, duration: 0.2 })
        .to(syncDot, { attr: { cx: 883, cy: 382.1 }, duration: 0.9, ease: 'power1.inOut' }, '<')
        .to(syncDot, { opacity: 0, duration: 0.2 });
      ambientItems.push(tl);
      return;
    }

    // 08. ANALÍTICA EDUCATIVA: semáforo de indicadores (RIESGO con halo sutil)
    if (slideIndex === 7) {
      const ellipses = slideEl.querySelectorAll('.sh-ellipse[data-role="content"]');
      if (ellipses.length) {
        ellipses.forEach((el, idx) => {
          const isRisk = idx === ellipses.length - 1;
          ambientItems.push(
            gsap.to(el, {
              scale: isRisk ? 1.28 : 1.16,
              boxShadow: isRisk ? '0 0 0 8px rgba(240, 90, 25, 0)' : 'none',
              duration: isRisk ? 2.2 : 2.8,
              delay: idx * 0.5,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut'
            })
          );
        });
      }
      return;
    }

    // 09. EVALUACIÓN CIENTÍFICA: flotación alternada sutil en Experimental y Control
    if (slideIndex === 8) {
      const cards = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).filter(
        (el) => parseFloat(el.style.width) > 500 && parseFloat(el.style.height) > 150
      );
      if (cards.length) {
        ambientItems.push(
          gsap.to(cards, {
            y: -3,
            duration: 3.0,
            stagger: { each: 1.2, repeat: -1, yoyo: true },
            ease: 'sine.inOut'
          })
        );
      }
      return;
    }

    // 10. DIFERENCIACIÓN: oleada en tarjetas 01–03 + latido suave en el "0"
    if (slideIndex === 9) {
      const cards = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).filter(
        (el) => parseFloat(el.style.width) > 300 && parseFloat(el.style.height) > 240
      );
      if (cards.length) {
        ambientItems.push(
          gsap.to(cards, {
            y: -3,
            duration: 2.7,
            stagger: { each: 0.85, repeat: -1, yoyo: true },
            ease: 'sine.inOut'
          })
        );
      }
      const zeroBox = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).find(
        (el) => el.innerText.trim() === '0'
      );
      if (zeroBox) {
        ambientItems.push(
          gsap.to(zeroBox, {
            scale: 1.07,
            duration: 2.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }
      return;
    }

    // 11. FACTIBILIDAD Y RESPONSABILIDAD: respiración serena en Privacidad, Docencia, Validación
    if (slideIndex === 10) {
      const cards = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).filter(
        (el) => parseFloat(el.style.width) > 300 && parseFloat(el.style.height) > 280
      );
      if (cards.length) {
        ambientItems.push(
          gsap.to(cards, {
            y: -3,
            duration: 2.9,
            stagger: { each: 0.95, repeat: -1, yoyo: true },
            ease: 'sine.inOut'
          })
        );
      }
      return;
    }

    // 12. CIERRE: respiración luminosa muy sutil en el mensaje naranja y línea divisoria
    if (slideIndex === 11) {
      const orangeHeadline = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).find(
        (el) => el.innerText.includes('Es una meta común')
      );
      if (orangeHeadline) {
        ambientItems.push(
          gsap.to(orangeHeadline, {
            opacity: 0.86,
            duration: 3.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }
      const divider = slideEl.querySelector('svg .anim-line[data-role="content"]');
      if (divider) {
        ambientItems.push(
          gsap.to(divider, {
            opacity: 0.5,
            duration: 3.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }
    }
  }

  /* ----------------------------------------------------------------------
     Animación de entrada GSAP 3 por diapositiva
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

  function animateSlide(slideIndex, slideEl) {
    stopAmbient();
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

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => startAmbient(slideIndex, slideEl)
    });
    activeTl = tl;

    if (accentBar) {
      tl.fromTo(
        accentBar,
        { scaleY: 0, transformOrigin: 'top center' },
        { scaleY: 1, duration: 0.45, ease: 'power4.out' },
        0
      );
    }

    if (chromeTop.length) {
      tl.fromTo(chromeTop, { y: -8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3, stagger: 0.04 }, 0.04);
    }
    if (chromeFoot.length) {
      tl.fromTo(chromeFoot, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.08);
    }

    if (title.length) {
      tl.fromTo(title, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45 }, 0.08);
    }
    if (subtitle.length) {
      tl.fromTo(subtitle, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4 }, 0.16);
    }

    if (contentBoxes.length) {
      tl.fromTo(
        contentBoxes,
        { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.42, stagger: 0.032 },
        0.18
      );
    }

    if (ellipses.length) {
      tl.fromTo(
        ellipses,
        { scale: 0.35, autoAlpha: 0, transformOrigin: 'center center' },
        { scale: 1, autoAlpha: 1, duration: 0.4, stagger: 0.05, ease: 'back.out(1.8)' },
        0.24
      );
    }

    if (contentLines.length) {
      tl.fromTo(
        contentLines,
        { strokeDashoffset: (i, el) => Number(el.dataset.len || 0), autoAlpha: 0.2 },
        { strokeDashoffset: 0, autoAlpha: 1, duration: 0.55, stagger: 0.045, ease: 'power2.inOut' },
        0.28
      );
    }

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
    animateSlide(current, slides[current]);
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
    stopAmbient();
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

  document.getElementById('btn-prev').addEventListener('click', prevSlide);
  document.getElementById('btn-next').addEventListener('click', nextSlide);
  document.getElementById('btn-overview').addEventListener('click', toggleOverview);
  document.getElementById('btn-close-overview').addEventListener('click', closeOverview);
  document.getElementById('btn-full').addEventListener('click', toggleFullscreen);
  document.getElementById('btn-print').addEventListener('click', () => {
    prepareForPrint();
    setTimeout(() => window.print(), 60);
  });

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

  // Navegación con ratón sobre el escenario:
  // Click izquierdo = atrás | Click derecho = adelante
  document.addEventListener('click', (e) => {
    if (e.button !== 0) return;
    if (overviewModal.classList.contains('is-open')) return;
    if (e.target.closest('.hud-controls, .overview-modal, a, button')) return;
    prevSlide();
  });

  document.addEventListener('contextmenu', (e) => {
    if (overviewModal.classList.contains('is-open')) return;
    if (e.target.closest('.hud-controls, .overview-modal, a, button')) return;
    e.preventDefault();
    nextSlide();
  });

  updateHUD();
  animateSlide(0, slides[0]);
})();
