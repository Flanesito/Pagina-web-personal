/**
 * ============================================================================
 * JS/BUEBITO.JS — Lógica del Minijuego "Buebito Chopesa" (Regalo Oculto)
 * ============================================================================
 * FILOSOFÍA DEL JUEGO:
 * - No existen respuestas incorrectas. Cualquier opción que elija Lesli (o
 *   cualquier palabrita que escriba) dispara un mensaje cariñoso y la acerca
 *   a desbloquear la imagen oculta con su código de regalo.
 * - Incluye:
 *   1. Preguntas de opción múltiple súper sencillas (empezando con "¿Me amas?").
 *   2. Una pregunta interactiva de texto con chips rápidos de 1 clic.
 *   3. Animación de apertura del huevito + confeti pastel + revelado sin blur.
 *   4. Modal Lightbox para ampliar la imagen del código y poder leerlo claro.
 *
 * ✏️ EDITA LAS PREGUNTAS Y REACCIONES EN EL ARREGLO `QUIZ_QUESTIONS` DE ABAJO.
 * ============================================================================
 */
'use strict';

/**
 * Lista editable de preguntas para consentir a Lesli antes de abrir el regalo.
 * `type: 'choice'` -> Botones de opción múltiple (todas son correctas).
 * `type: 'text'`   -> Campo de texto libre + botones de sugerencia rápida.
 */
const QUIZ_QUESTIONS = [
  {
    type: 'choice',
    question: '¿Me amas?',
    subtitle: 'Empecemos con la pregunta más fácil y bonita del universo...',
    options: [
      {
        label: '¡Sí, muchísimo! 💕',
        reaction: '¡Y yo te amo todavía más, mi Leli hermosa! Ya casi se mueve tu huevito...'
      },
      {
        label: 'Hasta el infinito y más allá ✨',
        reaction: '¡Qué respuesta tan preciosa! Mi corazón acaba de dar un saltito de felicidad.'
      },
      {
        label: 'Con toda mi alma 🩵',
        reaction: 'Porque el alma es eterna... ¡me derrites el corazón, mi ángel!'
      },
      {
        label: 'Más que ayer y menos que mañana 🌸',
        reaction: '¡Exactamente así crece lo que siento por ti cada día!'
      }
    ]
  },
  {
    type: 'choice',
    question: '¿Qué es lo que más te gusta de nuestros 6 meses juntos?',
    subtitle: 'Elige la que más te haga sonreír hoy (todas suman puntos infinitos).',
    options: [
      {
        label: 'Nuestras risas y chistes juntos 😊',
        reaction: 'Escucharte reír es oficialmente mi sonido favorito en todo el mundo.'
      },
      {
        label: 'Los abrazos y momentos de paz 🌿',
        reaction: 'Abrazarte se siente como llegar a casa después de un largo día.'
      },
      {
        label: 'Cada detalle y plática sin prisas ☕',
        reaction: 'Contigo hasta un minuto sencillo se convierte en un recuerdo inolvidable.'
      },
      {
        label: '¡Absolutamente todo contigo! 💖',
        reaction: '¡Sabía que dirías eso! Eres lo más bonito que me ha pasado.'
      }
    ]
  },
  {
    type: 'choice',
    question: '¿Cuántos meses más quieres que sigamos coleccionando recuerdos?',
    subtitle: 'Pista: cualquier opción hace brillar más el Buebito Chopesa.',
    options: [
      {
        label: 'Todos los que existan en la vida ✨',
        reaction: '¡Trato hecho! Firmado con el corazón para siempre.'
      },
      {
        label: 'Mil años y todavía nos faltarían 🌙',
        reaction: '¡Me encanta ese plan! No quiero soltar tu mano jamás.'
      },
      {
        label: 'Una eternidad entera 🩵',
        reaction: 'Una eternidad a tu lado suena como el sueño más bonito de todos.'
      }
    ]
  },
  {
    type: 'text',
    question: 'Escribe una palabrita bonita (o toca una sugerencia)',
    subtitle: 'Puede ser tu apodo favorito, cómo te sientes hoy o un "te amo" chiquito:',
    placeholder: 'Escribe lo que quieras aquí, mi amor...',
    quickChips: ['Te amo mi amor 💕', 'Felices 6 meses ✨', 'Eres mi persona favorita 🌸', 'Mi alma eterna 🩵'],
    getReaction: (value) =>
      `Guardé tu mensaje "${value}" en mi corazón. ¡Solo falta un último clic para romper el Buebito Chopesa!`
  },
  {
    type: 'choice',
    question: 'Última pregunta: ¿Lista para abrir tu Buebito Chopesa?',
    subtitle: 'Al elegir, la sorpresa se desbloqueará al instante frente a tus ojos.',
    options: [
      {
        label: '¡Sííí, ábrelo ya! 🥚✨',
        reaction: '¡A la cuenta de uno, dos, tres... SORPRESA DESBLOQUEADA!'
      },
      {
        label: '¡Obvio que sí, qué emoción! 🎀',
        reaction: '¡Rompiendo el cascarón con muchísimo amor para ti, mi Leli!'
      }
    ]
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const stage = document.getElementById('quiz-stage');
  const reactionBox = document.getElementById('quiz-reaction');
  const navActions = document.getElementById('quiz-nav-actions');
  const stepLabel = document.getElementById('quiz-step-label');
  const percentLabel = document.getElementById('quiz-percent-label');
  const progressBar = document.getElementById('quiz-progressbar');
  const progressFill = document.getElementById('quiz-progress-fill');

  const giftVault = document.getElementById('gift-vault');
  const giftStatusPill = document.getElementById('gift-status-pill');
  const giftSecretImg = document.getElementById('gift-secret-img');
  const eggSvg = document.getElementById('egg-svg');
  const btnZoomGift = document.getElementById('btn-zoom-gift');
  const btnReplayQuiz = document.getElementById('btn-replay-quiz');

  if (!stage || !giftVault) return;

  const giftLightbox = initGiftLightbox(giftSecretImg);

  let currentStep = 0;
  let currentAnswered = false;
  let unlocked = false;

  renderStep();

  if (btnZoomGift) {
    btnZoomGift.addEventListener('click', () => {
      if (unlocked) giftLightbox.open();
    });
  }

  if (giftSecretImg) {
    giftSecretImg.addEventListener('click', () => {
      if (unlocked) giftLightbox.open();
    });
  }

  if (btnReplayQuiz) {
    btnReplayQuiz.addEventListener('click', resetExperience);
  }

  /**
   * Actualiza la barra de progreso y etiquetas ARIA.
   */
  function updateProgress(completedCount) {
    const total = QUIZ_QUESTIONS.length;
    const percent = Math.round((completedCount / total) * 100);

    stepLabel.textContent =
      completedCount >= total
        ? '¡Cuestionario completado! 🎉'
        : `Pregunta ${currentStep + 1} de ${total}`;
    percentLabel.textContent = `${percent}%`;
    progressFill.style.width = `${percent}%`;
    progressBar.setAttribute('aria-valuenow', String(percent));
  }

  /**
   * Dibuja la pregunta actual (opción múltiple o texto libre).
   */
  function renderStep() {
    const q = QUIZ_QUESTIONS[currentStep];
    currentAnswered = false;

    updateProgress(currentStep);
    stage.textContent = '';
    navActions.textContent = '';
    reactionBox.classList.remove('is-visible');
    reactionBox.textContent = '';

    const title = document.createElement('h2');
    title.id = 'quiz-question-title';
    title.className = 'quiz-question-title page-enter';
    title.textContent = q.question;

    const sub = document.createElement('p');
    sub.className = 'quiz-question-sub page-enter';
    sub.textContent = q.subtitle;

    stage.append(title, sub);

    if (q.type === 'choice') {
      renderChoiceQuestion(q);
    } else if (q.type === 'text') {
      renderTextQuestion(q);
    }
  }

  /**
   * Renderiza opciones múltiples donde CADA respuesta es celebrada.
   */
  function renderChoiceQuestion(q) {
    const optionsWrap = document.createElement('div');
    optionsWrap.className = 'quiz-options';

    q.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option-btn';

      const textSpan = document.createElement('span');
      textSpan.textContent = opt.label;

      const iconSpan = document.createElement('span');
      iconSpan.setAttribute('aria-hidden', 'true');
      iconSpan.textContent = '♡';

      btn.append(textSpan, iconSpan);

      btn.addEventListener('click', () => {
        optionsWrap.querySelectorAll('.quiz-option-btn').forEach((b) => {
          b.classList.remove('is-selected');
          if (b.lastElementChild) b.lastElementChild.textContent = '♡';
        });

        btn.classList.add('is-selected');
        iconSpan.textContent = '♥';

        showReaction(opt.reaction);
        showContinueAction();
      });

      optionsWrap.appendChild(btn);
    });

    stage.appendChild(optionsWrap);
  }

  /**
   * Renderiza la pregunta de texto libre + chips rápidos (cero fricción).
   */
  function renderTextQuestion(q) {
    const group = document.createElement('div');
    group.className = 'quiz-text-group';

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'quiz-text-input';
    input.placeholder = q.placeholder;
    input.maxLength = 80;
    input.setAttribute('aria-label', q.question);

    const chipsWrap = document.createElement('div');
    chipsWrap.className = 'quick-chips';

    const confirmText = () => {
      const cleaned = input.value.trim();
      if (!cleaned) {
        // Incluso si hace clic vacío, le damos un empujoncito dulce
        input.value = 'Te amo muchísimo 💕';
      }
      showReaction(q.getReaction(input.value.trim()));
      showContinueAction();
    };

    q.quickChips.forEach((chipText) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'quick-chip';
      chip.textContent = chipText;
      chip.addEventListener('click', () => {
        input.value = chipText;
        confirmText();
      });
      chipsWrap.appendChild(chip);
    });

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'btn btn-secondary';
    saveBtn.style.alignSelf = 'flex-start';
    saveBtn.textContent = 'Guardar mi palabrita 💌';
    saveBtn.addEventListener('click', confirmText);

    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        confirmText();
      }
    });

    group.append(input, chipsWrap, saveBtn);
    stage.appendChild(group);
  }

  /**
   * Muestra la reacción cariñosa debajo de la pregunta.
   */
  function showReaction(message) {
    reactionBox.textContent = message;
    reactionBox.classList.add('is-visible');
  }

  /**
   * Muestra el botón para avanzar a la siguiente pregunta o desbloquear el regalo.
   */
  function showContinueAction() {
    if (currentAnswered) return;
    currentAnswered = true;

    const isLast = currentStep === QUIZ_QUESTIONS.length - 1;
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = isLast ? 'btn btn-sage page-enter' : 'btn btn-primary page-enter';
    nextBtn.textContent = isLast ? '🥚 ¡Desbloquear Buebito Chopesa!' : 'Siguiente Pregunta →';

    nextBtn.addEventListener('click', () => {
      if (isLast) {
        unlockGift();
      } else {
        currentStep += 1;
        renderStep();
      }
    });

    navActions.textContent = '';
    navActions.appendChild(nextBtn);
  }

  /**
   * Ejecuta la animación de apertura del huevito, lanza confeti pastel y
   * revela la imagen oculta del regalo (sin blur).
   */
  function unlockGift() {
    unlocked = true;
    updateProgress(QUIZ_QUESTIONS.length);

    // 1. Mensaje final en el panel izquierdo
    stage.textContent = '';
    navActions.textContent = '';

    const doneTitle = document.createElement('h2');
    doneTitle.className = 'quiz-question-title page-enter';
    doneTitle.textContent = '¡Lo lograste, mi Leli hermosa! 🌸';

    const doneText = document.createElement('p');
    doneText.className = 'quiz-question-sub page-enter';
    doneText.textContent =
      'Gracias por jugar conmigo y por regalarme los mejores 6 meses de mi vida. Tu Buebito Chopesa ya está abierto y listo para ti.';

    stage.append(doneTitle, doneText);
    reactionBox.textContent =
      '✨ Mira la tarjeta de tu Buebito Chopesa: tu regalo secreto ya fue revelado. Puedes ampliarlo para ver cada detalle con claridad.';
    reactionBox.classList.add('is-visible');

    // 2. El huevito vibra brevemente de emoción antes de revelarse
    if (eggSvg) {
      eggSvg.classList.remove('animate-float');
      eggSvg.classList.add('animate-egg-wiggle');
    }

    setTimeout(() => {
      giftVault.classList.add('is-unlocked');
      giftStatusPill.textContent = '🔓 ¡Sorpresa Desbloqueada!';
      launchPastelConfetti();

      // En móvil desplaza suavemente hacia el regalo recién revelado
      if (window.innerWidth <= 920) {
        giftVault.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 520);
  }

  /**
   * Permite volver a vivir la dinámica desde la pregunta 1.
   */
  function resetExperience() {
    unlocked = false;
    currentStep = 0;
    giftVault.classList.remove('is-unlocked');
    giftStatusPill.textContent = '🔒 Sorpresa Bloqueada';

    if (eggSvg) {
      eggSvg.classList.remove('animate-egg-wiggle');
      eggSvg.classList.add('animate-float');
    }

    renderStep();
  }

  /**
   * Genera una explosión ligera de confeti en la paleta atardecer pastel
   * (incluyendo destellos en rosa, verde salvia, blanco y azul pastel).
   */
  function launchPastelConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const palette = ['#F4ACB7', '#E58FA0', '#A8C3A4', '#96CDEF', '#FDECE6', '#C8A99A'];
    const rect = giftVault.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    for (let i = 0; i < 36; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';

      const angle = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.4;
      const distance = 90 + Math.random() * 190;
      const tx = `${Math.cos(angle) * distance}px`;
      const ty = `${Math.sin(angle) * distance - 50}px`;
      const rot = `${(Math.random() - 0.5) * 540}deg`;

      piece.style.left = `${originX}px`;
      piece.style.top = `${originY}px`;
      piece.style.width = `${8 + Math.random() * 7}px`;
      piece.style.height = `${8 + Math.random() * 9}px`;
      piece.style.borderRadius = i % 3 === 0 ? '50%' : '3px';
      piece.style.backgroundColor = palette[i % palette.length];
      piece.style.setProperty('--tx', tx);
      piece.style.setProperty('--ty', ty);
      piece.style.setProperty('--rot', rot);

      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 1450);
    }
  }
});

/**
 * Modal Lightbox exclusivo para ampliar la imagen del regalo "Buebito Chopesa".
 */
function initGiftLightbox(sourceImg) {
  const modal = document.getElementById('gift-lightbox');
  const closeBtn = document.getElementById('gift-lightbox-close');
  const modalImg = document.getElementById('gift-lightbox-img');

  if (!modal) return { open: () => {} };

  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const open = () => {
    if (sourceImg && modalImg) {
      modalImg.src = sourceImg.src;
    }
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
