/**
 * ============================================================================
 * JS/RECUERDOS.JS — Renderizado Dinámico de Tarjetas 50/50 -> 100% + Lightbox
 * ============================================================================
 * NOTA TÉCNICA (Seguridad y Buenas Prácticas de DOM):
 * Construimos los nodos con `document.createElement` y `textContent` en lugar
 * de interpolar cadenas crudas con `innerHTML`. Así evitamos inyección HTML
 * accidental (XSS) aunque los textos contengan símbolos especiales.
 *
 * INTERACCIÓN MULTIDISPOSITIVO:
 * - En escritorio (PC/Laptop): pasar el cursor (`:hover`) expande la foto al
 *   100% y revela el texto extra sentimental.
 * - En celular/tablet (táctil): tocar una tarjeta alterna `.is-revealed` para
 *   que Lesli disfrute exactamente el mismo efecto en su teléfono.
 * ============================================================================
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const data = Array.isArray(window.RECUERDOS_DATA) ? window.RECUERDOS_DATA : [];
  const grid = document.getElementById('memories-grid');
  const filtersContainer = document.getElementById('memories-filters');

  if (!grid || !filtersContainer) return;

  const lightbox = initMemoryLightbox();
  let activeCategory = 'Todos';

  // Extrae categorías únicas conservando el orden de aparición
  const categories = ['Todos', ...new Set(data.map((item) => item.categoria))];

  renderFilterButtons();
  renderMemories(activeCategory);

  /**
   * Genera los botones de filtro por etapa/mes.
   */
  function renderFilterButtons() {
    filtersContainer.textContent = '';

    categories.forEach((category) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-btn${category === activeCategory ? ' is-active' : ''}`;
      btn.textContent = category;
      btn.setAttribute('aria-pressed', String(category === activeCategory));

      btn.addEventListener('click', () => {
        activeCategory = category;
        renderFilterButtons();
        renderMemories(activeCategory);
      });

      filtersContainer.appendChild(btn);
    });
  }

  /**
   * Renderiza las tarjetas filtradas usando un DocumentFragment
   * (una sola inserción al DOM = mejor rendimiento).
   */
  function renderMemories(category) {
    const filtered =
      category === 'Todos'
        ? data
        : data.filter((item) => item.categoria === category);

    grid.textContent = '';
    const fragment = document.createDocumentFragment();

    filtered.forEach((memory, index) => {
      const card = buildMemoryCard(memory, index);
      fragment.appendChild(card);
    });

    grid.appendChild(fragment);
  }

  /**
   * Construye una tarjeta individual de recuerdo (50% imagen / 50% texto -> 100%).
   */
  function buildMemoryCard(memory, index) {
    const card = document.createElement('article');
    card.className = 'memory-card page-enter';
    card.style.animationDelay = `${index * 70}ms`;
    card.tabIndex = 0;
    card.setAttribute('aria-label', `${memory.titulo}. Pasa el cursor o presiona para ver la imagen completa y el mensaje.`);

    // 1. Mitad superior (imagen que crece al 100% al pasar el cursor)
    const media = document.createElement('div');
    media.className = 'memory-media';

    const img = document.createElement('img');
    img.src = memory.imagen;
    img.alt = memory.alt || memory.titulo;
    img.loading = 'lazy';
    img.decoding = 'async';
    media.appendChild(img);

    const badge = document.createElement('span');
    badge.className = 'memory-badge';
    badge.textContent = memory.etiqueta;
    media.appendChild(badge);

    // Botón para abrir la imagen en tamaño completo (Lightbox)
    const zoomBtn = document.createElement('button');
    zoomBtn.type = 'button';
    zoomBtn.className = 'memory-zoom-btn';
    zoomBtn.title = 'Ampliar recuerdo';
    zoomBtn.setAttribute('aria-label', `Ver ${memory.titulo} en pantalla completa`);
    zoomBtn.textContent = '⤢';
    zoomBtn.addEventListener('click', (event) => {
      event.stopPropagation(); // Evita disparar el toggle táctil de la tarjeta
      lightbox.open(memory);
    });

    // 2. Mitad inferior en reposo (resumen del recuerdo)
    const summary = document.createElement('div');
    summary.className = 'memory-summary';

    const summaryTop = document.createElement('div');
    const dateEl = document.createElement('span');
    dateEl.className = 'memory-date';
    dateEl.textContent = memory.fecha;

    const titleEl = document.createElement('h2');
    titleEl.className = 'memory-title';
    titleEl.textContent = memory.titulo;

    const shortTextEl = document.createElement('p');
    shortTextEl.className = 'memory-short-text';
    shortTextEl.textContent = memory.textoCorto;

    summaryTop.append(dateEl, titleEl, shortTextEl);

    const hintEl = document.createElement('span');
    hintEl.className = 'memory-hover-hint';
    hintEl.textContent = '✨ Pasa el cursor o toca para ver lo que sentí';

    summary.append(summaryTop, hintEl);

    // 3. Capa emergente sobre la imagen completa (texto extra sentimental)
    const overlay = document.createElement('div');
    overlay.className = 'memory-extra-overlay';

    const extraLabel = document.createElement('span');
    extraLabel.className = 'memory-extra-label';
    extraLabel.textContent = '💌 Lo que sentí en este momento';

    const extraTitle = document.createElement('h3');
    extraTitle.className = 'memory-extra-title';
    extraTitle.textContent = memory.titulo;

    const extraFeeling = document.createElement('p');
    extraFeeling.className = 'memory-extra-feeling';
    extraFeeling.textContent = memory.textoSentimiento;

    overlay.append(extraLabel, extraTitle, extraFeeling);

    // Soporte táctil y teclado para alternar la vista completa en celulares
    const toggleReveal = () => {
      const willOpen = !card.classList.contains('is-revealed');
      // Cierra otras tarjetas abiertas en móvil para mantener la vista limpia
      grid.querySelectorAll('.memory-card.is-revealed').forEach((other) => {
        if (other !== card) other.classList.remove('is-revealed');
      });
      card.classList.toggle('is-revealed', willOpen);
    };

    card.addEventListener('click', toggleReveal);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleReveal();
      }
    });

    card.append(media, zoomBtn, summary, overlay);
    return card;
  }
});

/**
 * Controlador reutilizable del modal Lightbox para Bellos Recuerdos.
 */
function initMemoryLightbox() {
  const modal = document.getElementById('memory-lightbox');
  const closeBtn = document.getElementById('lightbox-close');
  const imgEl = document.getElementById('lightbox-img');
  const dateEl = document.getElementById('lightbox-date');
  const titleEl = document.getElementById('lightbox-title');
  const feelingEl = document.getElementById('lightbox-feeling');

  if (!modal) {
    return { open: () => {} };
  }

  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const open = (memory) => {
    imgEl.src = memory.imagen;
    imgEl.alt = memory.alt || memory.titulo;
    dateEl.textContent = memory.fecha;
    titleEl.textContent = memory.titulo;
    feelingEl.textContent = memory.textoSentimiento;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  if (closeBtn) closeBtn.addEventListener('click', close);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      close();
    }
  });

  return { open, close };
}
