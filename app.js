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
  const notesPanel = document.getElementById('speaker-notes');
  const notesBtn = document.getElementById('btn-notes');

  const SPEAKER_NOTES = [
    {
      tiempo: '00:00 – 00:40 · 40 s',
      decir: 'Buenos días. Imaginen un grupo de hasta treinta estudiantes en el mismo curso de Moodle. Todos tienen la misma meta académica, pero llegan con conocimientos previos, preferencias de formato y tiempos disponibles distintos. Hoy todos recorren exactamente el mismo camino. Somos Mariana Meneses y Alfredo Aguilar, del Instituto Tecnológico de Morelia, con la asesoría del doctor Claudio Florián, y presentamos Trayecta: un plugin nativo para Moodle que integra perfilamiento multidimensional, recomendación híbrida de rutas y analítica educativa.',
      claves: ['Misma meta, caminos distintos', 'Equipo ITM + Asesor DCE. Claudio Florián', 'Perfilamiento + Recomendación + Analítica en Moodle'],
      transicion: 'Empecemos por entender por qué ocurre este problema en el aula.'
    },
    {
      tiempo: '00:40 – 01:35 · 55 s',
      decir: 'En educación superior, los estudiantes que comparten un curso difieren en tres dimensiones clave: sus conocimientos de partida, los formatos en que comprenden mejor —video, lectura o práctica— y las horas semanales que pueden dedicar al estudio. Sin embargo, cuando Moodle presenta los recursos en una secuencia única para todos, esa diversidad se ignora y la información de interacción se desaprovecha (Graf et al., 2009). Además, los datos del LMS suelen quedarse en reportes descriptivos sin convertirse en decisiones oportunas (Siemens & Baker, 2012). Una revisión de 78 estudios entre 2019 y 2024 confirmó que la gran mayoría de las rutas personalizadas sigue en fase conceptual o experimental (Bayly-Castaneda et al., 2024).',
      claves: ['Conocimientos, formato y tiempo', 'Secuencia común desaprovecha interacción', '78 estudios: fase conceptual/experimental'],
      transicion: 'Frente a este escenario, ¿qué propone Trayecta?'
    },
    {
      tiempo: '01:35 – 02:20 · 45 s',
      decir: 'Trayecta propone cerrar esa brecha integrando tres capacidades dentro del mismo flujo de Moodle. Primero, Perfila: construye una representación multidimensional del estudiante, sin etiquetarlo ni encasillarlo. Segundo, Recomienda: selecciona y ordena los recursos más pertinentes del curso dentro de la propia plataforma. Y tercero, Analiza: transforma los registros de actividad y las calificaciones en indicadores claros de progreso y riesgo. Todo esto con una premisa central: el estudiante recibe orientación personalizada, mientras el docente conserva en todo momento el control pedagógico del curso.',
      claves: ['01 Perfila (multidimensional)', '02 Recomienda (dentro de Moodle)', '03 Analiza (indicadores útiles)', 'Docente conserva el control'],
      transicion: 'Ahora bien, ¿bastaría con aplicar un test de estilos de aprendizaje?'
    },
    {
      tiempo: '02:20 – 03:15 · 55 s',
      decir: 'No. Pashler y colaboradores (2008) demostraron que adaptar la enseñanza únicamente al estilo de aprendizaje declarado no ofrece evidencia suficiente de mejora. Por eso, en Trayecta el estilo es solo una dimensión más dentro de cuatro herramientas complementarias: H1, el Index of Learning Styles de Felder-Silverman de 44 ítems (Felder & Spurlin, 2005; Litzinger et al., 2007); H2, Trayectoria, que registra el formato preferido y las horas disponibles por semana; H3, un módulo psicométrico obligatorio definido por el docente o asesor; y H4, un diagnóstico de conocimientos previos. H1 a H3 se aplican al iniciar el curso, mientras que H4 se repite al comenzar cada unidad.',
      claves: ['Pashler (2008): estilo aislado no basta', 'H1 ILS (44) · H2 Trayectoria · H3 Psicométrico · H4 Diagnóstico', 'H1–H3 inicio · H4 cada unidad'],
      transicion: 'Veamos cómo se traduce este perfil en la experiencia real de dos estudiantes.'
    },
    {
      tiempo: '03:15 – 04:05 · 50 s',
      decir: 'En este ejemplo ilustrativo de la unidad de modelado de requisitos, dos alumnos persiguen exactamente la misma competencia. El estudiante con Perfil A parte con dominio inicial, aprende mejor con video y dispone de dos horas por semana; Trayecta le prioriza un video introductorio, un ejemplo guiado y un ejercicio básico. En cambio, el estudiante con Perfil B tiene dominio alto, prefiere lectura técnica y cuenta con cuatro horas semanales; su ruta prioriza la lectura técnica, un caso aplicado y un ejercicio avanzado. Cambian el formato y el punto de partida, pero ambos convergen en los mismos objetivos y presentan exactamente la misma evaluación oficial.',
      claves: ['Ejemplo ilustrativo (no datos reales)', 'Perfil A: inicial · video · 2 h/sem', 'Perfil B: alto · texto · 4 h/sem', 'Mismos objetivos y misma evaluación'],
      transicion: '¿Cómo logra el motor hacer estas recomendaciones desde el primer día sin historial previo?'
    },
    {
      tiempo: '04:05 – 04:55 · 50 s',
      decir: 'Todo recomendador enfrenta el problema del arranque en frío cuando el curso comienza y aún no hay clics registrados (Schein et al., 2002). Por eso diseñamos un motor híbrido en dos etapas (Burke, 2002). En la etapa 01, al inicio, las recomendaciones parten de reglas pedagógicas que cruzan el perfil del alumno con los metadatos IEEE LOM de cada recurso —nivel, formato, unidad y duración— (Wiley, 2002), cuidando la carga cognitiva (Sweller, 1988) y ofreciendo múltiples representaciones bajo el Diseño Universal para el Aprendizaje (CAST, 2018). En la etapa 02, con interacciones, suma filtrado colaborativo progresivo; los pesos y umbrales se calibrarán en el piloto.',
      claves: ['Arranque en frío (Schein, 2002)', 'Motor híbrido (Burke, 2002)', '01 Reglas + IEEE LOM (Sweller, CAST)', '02 Suma colaborativo progresivo'],
      transicion: 'Y técnicamente, ¿por qué construimos Trayecta dentro de Moodle y no como una aplicación externa?'
    },
    {
      tiempo: '04:55 – 05:50 · 55 s',
      decir: 'Realizamos un estudio de viabilidad técnica sobre la instancia institucional de Moodle 5.1 y comprobamos que su API REST externa no permite hacer tres operaciones esenciales: escribir restricciones de acceso en recursos, leer los registros detallados de actividad ni programar tareas periódicas de sincronización. Por eso, local_trayecta se desarrolla en PHP 8.3 usando la API oficial de plugins de Moodle, sin tocar su código fuente. Comparte la misma base institucional PostgreSQL 16, donde una tarea programada ETL transforma los datos hacia un modelo dimensional en estrella, al cual Power BI Desktop se conecta en modo de solo lectura.',
      claves: ['API REST no restringe, no lee logs, no programa tareas', 'Plugin nativo PHP 8.3 en Moodle 5.1 sin tocar núcleo', 'PostgreSQL 16 compartida + ETL estrella', 'Power BI solo lectura'],
      transicion: '¿Qué ve el docente en esa capa de analítica educativa?'
    },
    {
      tiempo: '05:50 – 06:40 · 50 s',
      decir: 'Esta es la vista conceptual del panel del curso en Power BI, alimentada por el modelo en estrella (Kimball & Ross, 2013). Organiza la analítica del aprendizaje (Siemens, 2013) en tres niveles accionables: Actividad, para saber quién está participando y cuál es su avance; Rendimiento, con evaluaciones parciales para detectar qué unidad requiere refuerzo grupal; y Riesgo, con señales tempranas de rezago para identificar quién necesita acompañamiento (Schwendimann et al., 2017). El propósito es claro: este tablero no sustituye al docente, sino que le da evidencia oportuna para decidir cuándo intervenir.',
      claves: ['Vista conceptual (indicadores previstos)', 'Actividad · Rendimiento · Riesgo', 'Siemens (2013) · Kimball & Ross (2013)', 'Apoya al docente, no lo sustituye'],
      transicion: 'Como proyecto de investigación tecnológica, ¿cómo vamos a comprobar si realmente funciona?'
    },
    {
      tiempo: '06:40 – 07:35 · 55 s',
      decir: 'No asumimos mejoras por adelantado: las someteremos a evaluación en la materia de Fundamentos de Ingeniería de Software, de ISC, en el semestre agosto-diciembre de 2027. Antes del despliegue realizaremos pruebas unitarias y de integración con PHPUnit y una prueba piloto con diez voluntarios para confirmar una confiabilidad mínima de alfa de Cronbach de 0.70. Después, en el grupo de 25 a 30 estudiantes, aplicaremos un diseño cuasiexperimental con pre-test inicial: alrededor de quince alumnos en el grupo experimental con Trayecta y quince en el de control con Moodle estándar, ambos con las mismas evaluaciones oficiales. Al grupo experimental le mediremos usabilidad (SUS ≥ 68), aceptación (TAM ≥ 4/5) y tamaño del efecto.',
      claves: ['FIS · ISC · ago–dic 2027 · 25–30 alumnos', 'PHPUnit + piloto 10 voluntarios (α ≥ 0.70)', 'Cuasiexperimental: ≈15 vs ≈15 + pre-test', 'Metas: SUS ≥ 68 · TAM ≥ 4/5'],
      transicion: '¿Qué distingue entonces a Trayecta de otras herramientas educativas?'
    },
    {
      tiempo: '07:35 – 08:25 · 50 s',
      decir: 'La innovación de Trayecta no está en inventar otro cuestionario ni otro tablero aislado, sino en cerrar el ciclo completo dentro de la institución: 01, Personalización, combinando cuatro herramientas y diagnóstico continuo por unidad; 02, Adaptación real, aplicando rutas y restricciones nativas dentro de Moodle que evolucionan con la interacción; y 03, Evidencia, integrando analítica educativa y comparación controlada frente a Moodle estándar (Bayly-Castaneda et al., 2024; Jivet et al., 2018; Kimball & Ross, 2013). Todo esto operando sobre la infraestructura que el ITM ya tiene: cero servidores de aplicación adicionales previstos.',
      claves: ['01 Personalización + 02 Adaptación real + 03 Evidencia', '0 servidores de aplicación adicionales', 'Replicable en cualquier Moodle 5.1'],
      transicion: 'Para que esta innovación sea factible y responsable, también fijamos límites claros.'
    },
    {
      tiempo: '08:25 – 09:15 · 50 s',
      decir: 'Un proyecto viable en el aula debe respetar tres pilares. Primero, Privacidad: operamos bajo la Ley General de Protección de Datos Personales en Posesión de Sujetos Obligados (DOF, 2025), con consentimiento informado obligatorio, anonimización para análisis, roles nativos de Moodle y conexión de solo lectura en Power BI (Slade & Prinsloo, 2013). Segundo, Docencia: el profesor mantiene el control pedagógico aportando el catálogo multiformato existente, el módulo H3 y el banco de reactivos H4. Y tercero, Validación: seguimos una ruta incremental guiada por Design Science Research (Hevner et al., 2004): prototipo, pruebas, piloto y evaluación en aula.',
      claves: ['Privacidad: LGPDPPSO (DOF, 2025) + anonimización', 'Docencia: catálogo existente, H3 y H4', 'Validación DSR (Hevner, 2004): prototipo → piloto → aula'],
      transicion: 'Con estos elementos, cerramos nuestra propuesta.'
    },
    {
      tiempo: '09:15 – 10:00 · 45 s',
      decir: 'El futuro del aprendizaje no es una sola ruta rígida para todos. Es una meta común con caminos que se adaptan a cada estudiante sin perder el rigor académico ni el criterio del docente. Eso es Trayecta: perfilar de forma multidimensional, recomendar dentro de Moodle y analizar con evidencia para intervenir a tiempo. Nuestro próximo paso es completar el prototipo evaluado hacia la implementación en el Instituto Tecnológico de Morelia en agosto-diciembre de 2027. Muchas gracias por su atención; quedamos a su disposición para sus preguntas.',
      claves: ['Cierre circular: misma meta, caminos que se adaptan', 'Perfilar. Recomendar. Analizar.', 'Próximo paso: prototipo evaluado · ago–dic 2027'],
      transicion: 'Fin de la exposición — abrir ronda de preguntas.'
    }
  ];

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

  function ensureAmbientSvg(slideEl) {
    let svg = slideEl.querySelector('.ambient-svg');
    if (!svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 1280 720');
      svg.setAttribute('fill', 'none');
      svg.classList.add('ambient-svg');
      svg.style.cssText = 'position:absolute;inset:0;width:1280px;height:720px;pointer-events:none;z-index:10;overflow:visible;';
      slideEl.appendChild(svg);
      ambientNodes.push(svg);
    }
    return svg;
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

  function addAmbientPulsePair(svgLayer, r, fill) {
    const halo = addAmbientDot(svgLayer, r * 2.1, fill, 0);
    const core = addAmbientDot(svgLayer, r, fill, 0);
    return { halo, core };
  }

  /* ----------------------------------------------------------------------
     Animaciones ambientales sutiles por diapositiva (v2.3)
     ---------------------------------------------------------------------- */
  function startAmbient(slideIndex, slideEl) {
    stopAmbient();
    if (!window.gsap) return;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const svg = ensureAmbientSvg(slideEl);

    // 01. PORTADA: pulso sereno en nodos + 3 partículas con halo recorriendo las rutas
    if (slideIndex === 0) {
      const ellipses = slideEl.querySelectorAll('.sh-ellipse[data-role="content"]');
      if (ellipses.length) {
        ambientItems.push(
          gsap.to(ellipses, {
            scale: 1.24,
            duration: 2.2,
            stagger: 0.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }

      const branches = [
        [{ x: 870.7, y: 352.3 }, { x: 984.0, y: 211.2 }, { x: 1073.3, y: 211.2 }, { x: 1185.6, y: 352.3 }],
        [{ x: 870.7, y: 352.3 }, { x: 984.0, y: 351.3 }, { x: 1073.3, y: 351.4 }, { x: 1185.6, y: 352.3 }],
        [{ x: 870.7, y: 352.3 }, { x: 984.0, y: 491.5 }, { x: 1073.3, y: 491.5 }, { x: 1185.6, y: 352.3 }]
      ];
      branches.forEach((pts, bi) => {
        const { halo, core } = addAmbientPulsePair(svg, 5.5, '#F05A19');
        const tl = gsap.timeline({ repeat: -1, delay: bi * 0.9, repeatDelay: 0.6 });
        tl.set([halo, core], { attr: { cx: pts[0].x, cy: pts[0].y }, opacity: 0 })
          .to(core, { opacity: 0.95, duration: 0.3 })
          .to(halo, { opacity: 0.28, duration: 0.3 }, '<')
          .to([halo, core], { attr: { cx: pts[1].x, cy: pts[1].y }, duration: 1.15, ease: 'sine.inOut' }, '<')
          .to([halo, core], { attr: { cx: pts[2].x, cy: pts[2].y }, duration: 0.65, ease: 'none' })
          .to([halo, core], { attr: { cx: pts[3].x, cy: pts[3].y }, duration: 1.15, ease: 'sine.inOut' })
          .to([halo, core], { opacity: 0, duration: 0.35 }, '-=0.35');
        ambientItems.push(tl);
      });
      return;
    }

    // 02. EL PROBLEMA: puntos naranjas + flujo convergente hacia "1 secuencia" y "78 estudios"
    if (slideIndex === 1) {
      const dots = slideEl.querySelectorAll('.sh-ellipse[data-role="content"]');
      if (dots.length) {
        ambientItems.push(
          gsap.to(dots, {
            scale: 1.32,
            duration: 2.0,
            stagger: 0.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }

      const inLines = [
        { x1: 451.2, y1: 287.0, x2: 552.0, y2: 380.1 },
        { x1: 451.2, y1: 381.1, x2: 552.0, y2: 380.1 },
        { x1: 451.2, y1: 475.2, x2: 552.0, y2: 380.2 }
      ];
      inLines.forEach((ln, li) => {
        const d = addAmbientDot(svg, 4, '#AAB4BE', 0);
        const tl = gsap.timeline({ repeat: -1, delay: li * 0.6, repeatDelay: 1.2 });
        tl.set(d, { attr: { cx: ln.x1, cy: ln.y1 }, opacity: 0 })
          .to(d, { opacity: 0.85, duration: 0.2 })
          .to(d, { attr: { cx: ln.x2, cy: ln.y2 }, duration: 1.0, ease: 'power1.inOut' }, '<')
          .to(d, { opacity: 0, duration: 0.2 }, '-=0.2');
        ambientItems.push(tl);
      });

      const { halo, core } = addAmbientPulsePair(svg, 5, '#F05A19');
      const tlOut = gsap.timeline({ repeat: -1, repeatDelay: 0.9 });
      tlOut.set([halo, core], { attr: { cx: 753.6, cy: 379.2 }, opacity: 0 })
        .to(core, { opacity: 0.95, duration: 0.2 })
        .to(halo, { opacity: 0.26, duration: 0.2 }, '<')
        .to([halo, core], { attr: { cx: 808.3, cy: 379.2 }, duration: 1.1, ease: 'power1.inOut' }, '<')
        .to([halo, core], { opacity: 0, duration: 0.25 }, '-=0.25');
      ambientItems.push(tlOut);

      const card78 = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).find(
        (el) => el.style.background && el.style.background.toUpperCase().includes('FFF0E7')
      );
      if (card78) {
        ambientItems.push(
          gsap.to(card78, {
            boxShadow: '0 10px 30px rgba(240, 90, 25, 0.22)',
            duration: 2.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }
      return;
    }

    // 03. LA SOLUCIÓN: oleada clara en 01 PERFILA → 02 RECOMIENDA → 03 ANALIZA + pulsos en flechas
    if (slideIndex === 2) {
      const cards = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).filter(
        (el) => parseFloat(el.style.width) > 300 && parseFloat(el.style.height) > 200
      );
      if (cards.length) {
        ambientItems.push(
          gsap.to(cards, {
            y: -6,
            boxShadow: '0 12px 28px rgba(240, 90, 25, 0.16)',
            duration: 2.2,
            stagger: { each: 0.75, repeat: -1, yoyo: true },
            ease: 'sine.inOut'
          })
        );
      }
      [429.1, 826.6].forEach((sx, ai) => {
        const d = addAmbientDot(svg, 4.5, '#F05A19', 0);
        const tl = gsap.timeline({ repeat: -1, delay: ai * 0.8, repeatDelay: 1.0 });
        tl.set(d, { attr: { cx: sx, cy: 385.9 }, opacity: 0 })
          .to(d, { opacity: 0.9, duration: 0.15 })
          .to(d, { attr: { cx: sx + 28, cy: 385.9 }, duration: 0.75, ease: 'power1.inOut' }, '<')
          .to(d, { opacity: 0, duration: 0.2 }, '-=0.15');
        ambientItems.push(tl);
      });
      return;
    }

    // 04. PERFILAMIENTO: elevación secuencial H1–H4 + pulso en línea temporal inferior
    if (slideIndex === 3) {
      const cards = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).filter(
        (el) => parseFloat(el.style.width) > 260 && parseFloat(el.style.height) > 240
      );
      if (cards.length) {
        ambientItems.push(
          gsap.to(cards, {
            y: -6,
            boxShadow: '0 10px 24px rgba(28, 38, 51, 0.10)',
            duration: 2.1,
            stagger: { each: 0.55, repeat: -1, yoyo: true },
            ease: 'sine.inOut'
          })
        );
      }
      const d1 = addAmbientDot(svg, 4.5, '#F05A19', 0);
      const tl1 = gsap.timeline({ repeat: -1, repeatDelay: 0.8 });
      tl1.set(d1, { attr: { cx: 76.8, cy: 544.3 }, opacity: 0 })
        .to(d1, { opacity: 0.9, duration: 0.25 })
        .to(d1, { attr: { cx: 900.5, cy: 544.3 }, duration: 2.8, ease: 'sine.inOut' }, '<')
        .to(d1, { opacity: 0, duration: 0.25 }, '-=0.25');
      ambientItems.push(tl1);

      const d2 = addAmbientDot(svg, 4.5, '#187D71', 0);
      const tl2 = gsap.timeline({ repeat: -1, delay: 0.8, repeatDelay: 0.8 });
      tl2.set(d2, { attr: { cx: 958.1, cy: 544.3 }, opacity: 0 })
        .to(d2, { opacity: 0.9, duration: 0.25 })
        .to(d2, { attr: { cx: 1215.4, cy: 544.3 }, duration: 1.6, ease: 'sine.inOut' }, '<')
        .to(d2, { opacity: 0, duration: 0.25 }, '-=0.25');
      ambientItems.push(tl2);
      return;
    }

    // 05. EXPERIENCIA DEL ESTUDIANTE: dos partículas con halo sobre las tarjetas hasta MISMA EVALUACIÓN
    if (slideIndex === 4) {
      const pA = addAmbientPulsePair(svg, 5.5, '#F05A19');
      const tlA = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
      tlA.set([pA.halo, pA.core], { attr: { cx: 394, cy: 261.1 }, opacity: 0 })
        .to(pA.core, { opacity: 0.95, duration: 0.3 })
        .to(pA.halo, { opacity: 0.28, duration: 0.3 }, '<')
        .to([pA.halo, pA.core], { attr: { cx: 993.6, cy: 261.1 }, duration: 2.8, ease: 'none' }, '<')
        .to([pA.halo, pA.core], { attr: { cx: 1050.2, cy: 387.8 }, duration: 0.9, ease: 'sine.inOut' })
        .to([pA.halo, pA.core], { opacity: 0, duration: 0.3 }, '-=0.25');
      ambientItems.push(tlA);

      const pB = addAmbientPulsePair(svg, 5.5, '#187D71');
      const tlB = gsap.timeline({ repeat: -1, delay: 1.0, repeatDelay: 0.6 });
      tlB.set([pB.halo, pB.core], { attr: { cx: 394, cy: 515.6 }, opacity: 0 })
        .to(pB.core, { opacity: 0.95, duration: 0.3 })
        .to(pB.halo, { opacity: 0.28, duration: 0.3 }, '<')
        .to([pB.halo, pB.core], { attr: { cx: 993.6, cy: 515.6 }, duration: 2.8, ease: 'none' }, '<')
        .to([pB.halo, pB.core], { attr: { cx: 1050.2, cy: 387.8 }, duration: 0.9, ease: 'sine.inOut' })
        .to([pB.halo, pB.core], { opacity: 0, duration: 0.3 }, '-=0.25');
      ambientItems.push(tlB);
      return;
    }

    // 06. MOTOR HÍBRIDO: pulso cruzando la flecha central + resplandor en tarjeta 02
    if (slideIndex === 5) {
      const { halo, core } = addAmbientPulsePair(svg, 5.5, '#F05A19');
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.9 });
      tl.set([halo, core], { attr: { cx: 590.4, cy: 376.3 }, opacity: 0 })
        .to(core, { opacity: 0.95, duration: 0.2 })
        .to(halo, { opacity: 0.3, duration: 0.2 }, '<')
        .to([halo, core], { attr: { cx: 673.9, cy: 376.3 }, duration: 1.25, ease: 'power1.inOut' }, '<')
        .to([halo, core], { opacity: 0, duration: 0.25 }, '-=0.2');
      ambientItems.push(tl);

      const darkCard = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).find(
        (el) => el.style.background && el.style.background.toUpperCase().includes('141B25')
      );
      if (darkCard) {
        ambientItems.push(
          gsap.to(darkCard, {
            boxShadow: '0 14px 36px rgba(240, 90, 25, 0.24)',
            duration: 2.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }
      return;
    }

    // 07. ARQUITECTURA: pulsos ETL continuos en ambas flechas + oleada en las 3 píldoras
    if (slideIndex === 6) {
      const { halo, core } = addAmbientPulsePair(svg, 5, '#F05A19');
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8 });
      tl.set([halo, core], { attr: { cx: 415.7, cy: 382.1 }, opacity: 0 })
        .to(core, { opacity: 0.95, duration: 0.2 })
        .to(halo, { opacity: 0.28, duration: 0.2 }, '<')
        .to([halo, core], { attr: { cx: 461.8, cy: 382.1 }, duration: 0.75, ease: 'power1.inOut' }, '<')
        .to([halo, core], { opacity: 0, duration: 0.2 })
        .set([halo, core], { attr: { cx: 816.0, cy: 382.1 } })
        .to(core, { opacity: 0.95, duration: 0.2 })
        .to(halo, { opacity: 0.28, duration: 0.2 }, '<')
        .to([halo, core], { attr: { cx: 883.2, cy: 382.1 }, duration: 0.9, ease: 'power1.inOut' }, '<')
        .to([halo, core], { opacity: 0, duration: 0.2 });
      ambientItems.push(tl);

      const pills = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).filter(
        (el) => el.style.background && el.style.background.toUpperCase().includes('FFF0E7')
      );
      if (pills.length) {
        ambientItems.push(
          gsap.to(pills, {
            y: -4,
            boxShadow: '0 6px 18px rgba(240, 90, 25, 0.16)',
            duration: 2.0,
            stagger: { each: 0.65, repeat: -1, yoyo: true },
            ease: 'sine.inOut'
          })
        );
      }
      return;
    }

    // 08. ANALÍTICA EDUCATIVA: semáforo vivo + onda radar sutil en RIESGO
    if (slideIndex === 7) {
      const ellipses = slideEl.querySelectorAll('.sh-ellipse[data-role="content"]');
      if (ellipses.length) {
        ellipses.forEach((el, idx) => {
          const isRisk = idx === ellipses.length - 1;
          ambientItems.push(
            gsap.to(el, {
              scale: isRisk ? 1.35 : 1.22,
              duration: isRisk ? 1.9 : 2.5,
              delay: idx * 0.45,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut'
            })
          );
        });
      }
      const riskRing = addAmbientDot(svg, 8, 'none', 0);
      riskRing.setAttribute('cx', '94.1');
      riskRing.setAttribute('cy', '514.6');
      riskRing.setAttribute('stroke', '#F05A19');
      riskRing.setAttribute('stroke-width', '2');
      const tlRing = gsap.timeline({ repeat: -1, repeatDelay: 0.8 });
      tlRing.set(riskRing, { attr: { r: 8 }, opacity: 0.75 })
        .to(riskRing, { attr: { r: 24 }, opacity: 0, duration: 1.8, ease: 'power2.out' });
      ambientItems.push(tlRing);
      return;
    }

    // 09. EVALUACIÓN CIENTÍFICA: flotación suave alternada + pulso en ≈15
    if (slideIndex === 8) {
      const cards = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).filter(
        (el) => parseFloat(el.style.width) > 500 && parseFloat(el.style.height) > 150
      );
      if (cards.length) {
        ambientItems.push(
          gsap.to(cards, {
            y: -5,
            boxShadow: '0 10px 26px rgba(28, 38, 51, 0.09)',
            duration: 2.5,
            stagger: { each: 1.0, repeat: -1, yoyo: true },
            ease: 'sine.inOut'
          })
        );
      }
      const nums = slideEl.querySelectorAll('.count-up');
      if (nums.length) {
        ambientItems.push(
          gsap.to(nums, {
            scale: 1.06,
            display: 'inline-block',
            duration: 2.5,
            stagger: 1.0,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }
      return;
    }

    // 10. DIFERENCIACIÓN: oleada en tarjetas 01–03 + latido claro en el "0"
    if (slideIndex === 9) {
      const cards = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).filter(
        (el) => parseFloat(el.style.width) > 300 && parseFloat(el.style.height) > 240
      );
      if (cards.length) {
        ambientItems.push(
          gsap.to(cards, {
            y: -6,
            boxShadow: '0 12px 26px rgba(240, 90, 25, 0.14)',
            duration: 2.2,
            stagger: { each: 0.75, repeat: -1, yoyo: true },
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
            scale: 1.12,
            duration: 2.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }
      return;
    }

    // 11. FACTIBILIDAD Y RESPONSABILIDAD: oleada serena en Privacidad, Docencia, Validación
    if (slideIndex === 10) {
      const cards = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).filter(
        (el) => parseFloat(el.style.width) > 300 && parseFloat(el.style.height) > 280
      );
      if (cards.length) {
        ambientItems.push(
          gsap.to(cards, {
            y: -6,
            boxShadow: '0 12px 26px rgba(28, 38, 51, 0.09)',
            duration: 2.4,
            stagger: { each: 0.85, repeat: -1, yoyo: true },
            ease: 'sine.inOut'
          })
        );
      }
      return;
    }

    // 12. CIERRE: barrido de luz sutil sobre la línea divisoria + respiración en la frase naranja
    if (slideIndex === 11) {
      const { halo, core } = addAmbientPulsePair(svg, 4, '#F05A19');
      const tlSweep = gsap.timeline({ repeat: -1, repeatDelay: 1.2 });
      tlSweep.set([halo, core], { attr: { cx: 67.2, cy: 482.9 }, opacity: 0 })
        .to(core, { opacity: 0.85, duration: 0.4 })
        .to(halo, { opacity: 0.25, duration: 0.4 }, '<')
        .to([halo, core], { attr: { cx: 1207.7, cy: 482.9 }, duration: 3.6, ease: 'sine.inOut' }, '<')
        .to([halo, core], { opacity: 0, duration: 0.4 }, '-=0.4');
      ambientItems.push(tlSweep);

      const orangeHeadline = Array.from(slideEl.querySelectorAll('.sh-rect[data-role="content"]')).find(
        (el) => el.innerText.includes('Es una meta común')
      );
      if (orangeHeadline) {
        ambientItems.push(
          gsap.to(orangeHeadline, {
            opacity: 0.84,
            duration: 2.8,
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
      defaults: { ease: 'power3.out' }
    });
    activeTl = tl;
    tl.call(() => startAmbient(slideIndex, slideEl), null, 0.85);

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
  function renderNotes() {
    if (!notesPanel) return;
    const item = SPEAKER_NOTES[current];
    if (!item) return;
    const num = String(current + 1).padStart(2, '0');
    const tot = String(totalSlides).padStart(2, '0');
    document.getElementById('sn-meta').innerHTML = `LÁMINA ${num} / ${tot} <span>${item.tiempo}</span>`;
    document.getElementById('sn-say').textContent = item.decir;
    document.getElementById('sn-keys').innerHTML = item.claves.map((k) => `<span class="sn-key">${k}</span>`).join('');
    document.getElementById('sn-next').innerHTML = `<b>Transición →</b> ${item.transicion}`;
  }

  function toggleNotes() {
    if (!notesPanel) return;
    const open = notesPanel.classList.toggle('is-visible');
    notesPanel.setAttribute('aria-hidden', String(!open));
    if (notesBtn) notesBtn.classList.toggle('is-active', open);
  }

  function updateHUD() {
    const num = String(current + 1).padStart(2, '0');
    const tot = String(totalSlides).padStart(2, '0');
    if (counterEl) counterEl.innerHTML = `<span>${num}</span> / ${tot}`;
    if (progressBar) progressBar.style.width = `${((current + 1) / totalSlides) * 100}%`;
    document.querySelectorAll('.ov-card').forEach((c, idx) => {
      c.classList.toggle('is-current', idx === current);
    });
    renderNotes();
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

  let pitchInterval = null;
  let pitchElapsedSeconds = 0;

  function toggleClock() {
    const btn = document.getElementById('btn-clock');
    if (!btn) return;
    if (pitchInterval) {
      clearInterval(pitchInterval);
      pitchInterval = null;
      pitchElapsedSeconds = 0;
      btn.classList.remove('is-active');
      btn.textContent = 'RELOJ 10:00 (R)';
      return;
    }
    btn.classList.add('is-active');
    const renderClock = () => {
      const remaining = Math.max(0, 600 - pitchElapsedSeconds);
      const m = String(Math.floor(remaining / 60)).padStart(2, '0');
      const s = String(remaining % 60).padStart(2, '0');
      btn.textContent = `TIEMPO: ${m}:${s} (R)`;
    };
    renderClock();
    pitchInterval = setInterval(() => {
      pitchElapsedSeconds += 1;
      renderClock();
      if (pitchElapsedSeconds >= 600) {
        clearInterval(pitchInterval);
        pitchInterval = null;
        btn.textContent = '¡10:00 CUMPLIDOS!';
      }
    }, 1000);
  }

  document.getElementById('btn-prev').addEventListener('click', prevSlide);
  document.getElementById('btn-next').addEventListener('click', nextSlide);
  const btnClock = document.getElementById('btn-clock');
  if (btnClock) btnClock.addEventListener('click', toggleClock);
  const btnOverview = document.getElementById('btn-overview');
  if (btnOverview) btnOverview.addEventListener('click', toggleOverview);
  if (notesBtn) notesBtn.addEventListener('click', toggleNotes);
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
    } else if (e.key.toLowerCase() === 'n') {
      e.preventDefault();
      toggleNotes();
    } else if (e.key.toLowerCase() === 'r') {
      e.preventDefault();
      toggleClock();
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
    if (e.target.closest('#speaker-notes, .hud-controls, .overview-modal, a, button')) return;
    prevSlide();
  });

  document.addEventListener('contextmenu', (e) => {
    if (overviewModal.classList.contains('is-open')) return;
    if (e.target.closest('#speaker-notes, .hud-controls, .overview-modal, a, button')) return;
    e.preventDefault();
    nextSlide();
  });

  updateHUD();
  animateSlide(0, slides[0]);
})();
