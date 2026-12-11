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
    fecha: 'Mes 1 · [24 de Junio]',
    titulo: '[La primera vez que te vi y me enamoré]',
    imagen: '../img/lesli-1.jpeg',
    alt: 'Recuerdo 1 con Lesli',
    textoCorto:
      '[En el momento que te vi, me di cuenta de que tú eras una mujer muy linda y llena de amor.]',
    textoSentimiento:
      '[Para ser honesto contigo, en el preciso momento que vi tu foto, me enamoré al instante de ver a una mujer tan linda como tú, me llene de alegría, como ver un angel del mismisimo cielo.]'
  },
  {
    id: 2,
    categoria: 'Meses 1-2',
    etiqueta: 'Mes 2',
    fecha: 'Mes 2 · [Escribe la fecha aquí]',
    titulo: '[Risas, café y pláticas eternas]',
    imagen: '../img/lesli-2.jpeg',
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
    imagen: '../img/lesli-3.jpeg',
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
    imagen: '../img/lesli-4.jpeg',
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
    imagen: '../img/lesli-5.jpeg',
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
    imagen: '../img/lesli-6.jpeg',
    alt: 'Recuerdo 6 celebrando 6 meses con Lesli',
    textoCorto:
      '[Una foto especial para celebrar que hoy cumplen 6 meses maravillosos.]',
    textoSentimiento:
      '[Escribe aquí lo que sientes hoy al mirar atrás todo lo vivido en estos 6 meses junto a Lesli.]'
  },
  {
    id: 7,
    categoria: 'Meses 5-6',
    etiqueta: 'Mes 6',
    fecha: 'Mes 6 · ¡Felices 6 Meses Amor de Mi Vida!',
    titulo: 'Medio año amándo cada vez más a mi anegelito hermoso',
    imagen: '../img/lesli-7.jpeg',
    alt: 'Recuerdo 6 celebrando 6 meses con Lesli',
    textoCorto:
      'Recuerdas ese día que te pedí que fueras mi novia y me dijiste que sí, ese día fue el mejor de mi vida y lo recordaré por siempre y pa siempe mi amor.',
    textoSentimiento:
      'Recuerdas cuando te dije que tomaras esa foto de tus dedos haciendo un corazón y no sabías para que era y te dije que será una sorpresa JIJIJI'
  },
  {
    id: 8,
    categoria: 'Meses 5-6',
    etiqueta: 'Mes 6',
    fecha: 'Mes 6 · ¡Felices 6 Meses y Los Que Faltan Mi Ponejita Preciosa!',
    titulo: 'Todos los días adorando a mi ponejita preciosa, hermosa y tierna',
    imagen: '../img/lesli-8.jpeg',
    alt: 'Recuerdo 6 celebrando 6 meses con Lesli',
    textoCorto:
      'Una ponejita bien linda que se robó mi corazón y que me hace sentir el hombre más feliz del mundo, te amo con toda el alma.',
    textoSentimiento:
      'Todavía recuerdo cuando me enviaste ese sticker de un ponejito y de lo mucho que te gustan los ponejitos bien lindos como tú mi amor.'
  }
  
];
