/**
 * ============================================================================
 * JS/MAIN.JS — Módulo Global Compartido por Todas las Páginas
 * ============================================================================
 * RESPONSABILIDADES:
 * 1. Menú superior responsivo (hamburguesa móvil + sombra al hacer scroll).
 * 2. Animaciones de aparición progresiva al hacer scroll (IntersectionObserver).
 * 3. Conteo animado de tarjetas KPI (Count-Up suave con requestAnimationFrame).
 * 4. Partículas ambientales tipo pétalos pastel de atardecer.
 * 5. Transición suave de salida al navegar entre subpáginas internas.
 *
 * NOTA TÉCNICA (IIFE + Modo Estricto):
 * Todo el archivo corre dentro de `DOMContentLoaded` en modo estricto para
 * evitar contaminar el ámbito global (`window`) y asegurar que el DOM exista
 * antes de consultar elementos.
 * ============================================================================
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initHeaderAndMobileMenu();
  initScrollReveal(prefersReducedMotion);
  initKpiCounters(prefersReducedMotion);
  initPageTransitions(prefersReducedMotion);

  if (!prefersReducedMotion) {
    initAmbientPetals();
  }
});

/**
 * 1. Control del encabezado fijo (sombra al scrollear) y menú móvil accesible.
 */
function initHeaderAndMobileMenu() {
  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  // Eleva sutilmente el navbar cuando el usuario baja la página
  if (header) {
    const updateHeaderState = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
  }

  // Menú desplegable en pantallas pequeñas
  if (toggleBtn && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    };

    toggleBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    // Cerrar al hacer clic en cualquier enlace o al presionar Escape
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }
}

/**
 * 2. Animaciones de entrada al hacer scroll usando IntersectionObserver.
 * NOTA TÉCNICA:
 * IntersectionObserver es mucho más eficiente que escuchar `window.onscroll`,
 * porque el navegador nos avisa solo cuando el elemento entra al viewport.
 */
function initScrollReveal(prefersReducedMotion) {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target); // Una vez visible, deja de observarse (ahorra CPU)
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px 80px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * 3. Animación Count-Up para las tarjetas KPI del index.html.
 * Lee `data-count-target` (número final) y `data-count-suffix` (texto final).
 */
function initKpiCounters(prefersReducedMotion) {
  const counters = document.querySelectorAll('[data-count-target]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = Number(el.dataset.countTarget);
    const suffix = el.dataset.countSuffix || '';

    if (Number.isNaN(target) || prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1250; // milisegundos
    const startTime = performance.now();

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Curva easeOutCubic: empieza rápido y frena con elegancia
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.round(eased * target);
      el.textContent = `${currentVal}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };

    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.45 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/**
 * 4. Crea pétalos pastel muy sutiles flotando en el fondo (ambiente de atardecer).
 * Mantiene una cantidad pequeña (14 elementos) para no saturar visualmente ni
 * afectar la batería de dispositivos móviles.
 */
function initAmbientPetals() {
  const layer = document.getElementById('ambient-layer');
  if (!layer) return;

  const colors = ['#F9CCD5', '#F4ACB7', '#D8E7D6', '#FDECE6', '#D7EEFC'];
  // Menos partículas en celular/iPhone para priorizar 60fps suaves y batería
  const petalCount = window.innerWidth < 768 ? 6 : 10;

  for (let i = 0; i < petalCount; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'ambient-petal';

    const size = 10 + Math.random() * 14;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 0.72}px`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.backgroundColor = colors[i % colors.length];
    petal.style.animationDuration = `${12 + Math.random() * 14}s`;
    petal.style.animationDelay = `${Math.random() * -18}s`;

    layer.appendChild(petal);
  }
}

/**
 * 5. Transición suave de salida al hacer clic en enlaces internos entre páginas.
 * Mejora la sensación de "aplicación fluida" en sitios multipágina estáticos.
 */
function initPageTransitions(prefersReducedMotion) {
  if (prefersReducedMotion) return;

  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    // Ignorar anclas internas (#), enlaces externos o descargas
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) {
      return;
    }

    link.addEventListener('click', (event) => {
      // Respeta clics con Ctrl/Cmd/Shift (abrir en nueva pestaña)
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      document.body.classList.add('is-leaving');
      setTimeout(() => {
        window.location.href = href;
      }, 220);
    });
  });

  // Si el usuario vuelve con el botón "Atrás" del navegador (bfcache), restaura opacidad
  window.addEventListener('pageshow', () => {
    document.body.classList.remove('is-leaving');
  });
}
