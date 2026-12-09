/**
 * ============================================================================
 * JS/RECUERDOS-DATA.JS — Catálogo Editable de "Bellos Recuerdos"
 * ============================================================================
 * ✏️ GUÍA RÁPIDA PARA AGREGAR O EDITAR TUS FOTOS Y TEXTOS:
 * Este archivo funciona exactamente igual que un catálogo de productos en un
 * carrito de compras, pero diseñado para los recuerdos de tus 6 meses con Lesli.
 *
 * CÓMO PERSONALIZAR CADA RECUERDO:
 * 1. Guarda tu foto dentro de la carpeta `img/` (ejemplo: `img/foto-playa.jpg`).
 * 2. En el campo `imagen`, escribe `../img/foto-playa.jpg` (siempre con `../img/`
 *    porque la página `recuerdos.html` vive dentro de la subcarpeta `pages/`).
 * 3. Escribe tus propias palabras en:
 *    - `titulo`:        Nombre corto del recuerdo.
 *    - `fecha`:         Día o mes (ej. "Mes 1 · 14 de Junio").
 *    - `categoria`:     Sirve para los botones de filtro ("Meses 1-2", "Meses 3-4", etc.).
 *    - `textoCorto`:    Aparece en la mitad inferior de la tarjeta ANTES de pasar el cursor.
 *    - `textoSentimiento`: ¡EL MÁS ESPECIAL! Aparece sobre la imagen COMPLETA cuando
 *                          Lesli pasa el cursor por encima (o toca la tarjeta en móvil).
 *
 * ¿QUIERES AGREGAR MÁS FOTOS?
 * Solo copia uno de los bloques `{ ... },` y pégalo al final de la lista con un
 * nuevo `id` consecutivo. ¡La galería creará la tarjeta nueva automáticamente!
 * ============================================================================
 */
'use strict';

window.RECUERDOS_DATA = [
  {
    id: 1,
    categoria: 'Meses 1-2',
    etiqueta: 'Mes 1',
    fecha: 'Mes 1 · [Escribe la fecha aquí]',
    titulo: '[Título de nuestro primer recuerdo]',
    imagen: '../img/recuerdo-1.svg',
    alt: 'Recuerdo 1 con Lesli',
    textoCorto:
      '[Aquí escribe una descripción cortita de este momento. Se verá en la mitad inferior de la tarjeta.]',
    textoSentimiento:
      '[Aquí escribe tus palabras extra sobre lo que SENTISTE en este momento con Lesli: nervios bonitos, alegría, paz... Este mensaje aparece cuando pasa el cursor y la foto se muestra completa.]'
  },
  {
    id: 2,
    categoria: 'Meses 1-2',
    etiqueta: 'Mes 2',
    fecha: 'Mes 2 · [Escribe la fecha aquí]',
    titulo: '[Risas, café y pláticas eternas]',
    imagen: '../img/recuerdo-2.svg',
    alt: 'Recuerdo 2 con Lesli',
    textoCorto:
      '[Cuenta brevemente dónde estaban o qué hacían ese día especial juntos.]',
    textoSentimiento:
      '[Escribe lo que pasó por tu mente y tu corazón ese día al ver a Lesli sonreír. Al pasar el cursor se despliega este texto sobre la imagen completa.]'
  },
  {
    id: 3,
    categoria: 'Meses 3-4',
    etiqueta: 'Mes 3',
    fecha: 'Mes 3 · [Escribe la fecha aquí]',
    titulo: '[Un atardecer inolvidable contigo]',
    imagen: '../img/recuerdo-3.svg',
    alt: 'Recuerdo 3 con Lesli',
    textoCorto:
      '[Describe en una o dos líneas por qué esta foto es de tus favoritas.]',
    textoSentimiento:
      '[Cuéntale a Lesli qué sentiste exactamente en ese instante y por qué guardas ese recuerdo con tanto cariño en tu corazón.]'
  },
  {
    id: 4,
    categoria: 'Meses 3-4',
    etiqueta: 'Mes 4',
    fecha: 'Mes 4 · [Escribe la fecha aquí]',
    titulo: '[Pequeños detalles que lo son todo]',
    imagen: '../img/recuerdo-4.svg',
    alt: 'Recuerdo 4 con Lesli',
    textoCorto:
      '[Resume en pocas palabras esta anécdota bonita de su cuarto mes.]',
    textoSentimiento:
      '[Escribe aquí esa confesión tierna de lo que sentiste cuando vivieron este momento juntos.]'
  },
  {
    id: 5,
    categoria: 'Meses 5-6',
    etiqueta: 'Mes 5',
    fecha: 'Mes 5 · [Escribe la fecha aquí]',
    titulo: '[Nuestro momento favorito]',
    imagen: '../img/recuerdo-5.svg',
    alt: 'Recuerdo 5 con Lesli',
    textoCorto:
      '[Agrega una frase corta que introduzca esta foto especial del mes 5.]',
    textoSentimiento:
      '[Describe cómo te hizo sentir Lesli ese día y qué te gustaría repetir mil veces con ella.]'
  },
  {
    id: 6,
    categoria: 'Meses 5-6',
    etiqueta: 'Mes 6',
    fecha: 'Mes 6 · ¡Felices 6 Meses!',
    titulo: '[Medio año amándote más cada día]',
    imagen: '../img/recuerdo-6.svg',
    alt: 'Recuerdo 6 celebrando 6 meses con Lesli',
    textoCorto:
      '[Una foto especial para celebrar que hoy cumplen 6 meses maravillosos.]',
    textoSentimiento:
      '[Escribe aquí lo que sientes hoy al mirar atrás todo lo vivido en estos 6 meses junto a Lesli.]'
  }
];
