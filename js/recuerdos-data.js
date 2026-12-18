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
    fecha: 'Mes 1 · 24 de Junio',
    titulo: 'La primera vez que te vi y me enamoré',
    imagen: '../img/lesli-1.jpeg',
    alt: 'Recuerdo 1 con Lesli',
    textoCorto:
      'En el momento que te vi, me di cuenta de que tú eras una mujer muy linda y llena de amor.',
    textoSentimiento:
      'Para ser honesto contigo, en el preciso momento que vi tu foto, me enamoré al instante de ver a una mujer tan linda como tú, me llene de alegría, como ver un angel del mismisimo cielo.'
  },
  {
    id: 2,
    categoria: 'Meses 1-2',
    etiqueta: 'Mes 2',
    fecha: 'Mes 2 ',
    titulo: 'Risas y pláticas eternas',
    imagen: '../img/lesli-2.jpeg',
    alt: 'Recuerdo 2 con Lesli',
    textoCorto:
      'El mejor regalo de cumpleaños fue tenerte a mi lado.',
    textoSentimiento:
      'Solo tú sabes lo que me provocó esa carta esccrita con tu puño y letra, desde ese momento me di cuenta de que tú eres la mujer que quiero a mi lado para toda la eternidad.'
  },
  {
    id: 3,
    categoria: 'Meses 3-4',
    etiqueta: 'Mes 3',
    fecha: 'Mes 3 ',
    titulo: 'Una mirada que lo cambio todo en mi vida',
    imagen: '../img/lesli-3.jpeg',
    alt: 'Recuerdo 3 con Lesli',
    textoCorto:
      'Esta foto es de mis favoritaas, ya que no quiero que el fulgor de tus ojos se apague nunca.',
    textoSentimiento:
      'Porque me enamré de ellos desde el primer momento que los vi, son como un rayito de sol que ilumina mi vida.'
  },
  {
    id: 4,
    categoria: 'Meses 3-4',
    etiqueta: 'Mes 4',
    fecha: 'Mes 4',
    titulo: 'Mi Chulisima Vaquerita hermosa y tierna',
    imagen: '../img/lesli-4.jpeg',
    alt: 'Recuerdo 4 con Lesli',
    textoCorto:
      'La vaquera más hermosa de toda la tierra y galaxia.',
    textoSentimiento:
      'En el preciso momento que te vi con este tipo de ropa, me di cuenta que tu eres la mujer de mis sueños.'
  },
  {
    id: 5,
    categoria: 'Meses 5-6',
    etiqueta: 'Mes 5',
    fecha: 'Mes 5',
    titulo: 'Nuestro momento favorito',
    imagen: '../img/lesli-5.jpeg',
    alt: 'Recuerdo 5 con Lesli',
    textoCorto:
      'La que mujer que atiende a mi corazón y me hace sentir el hombre más feliz del mundo.',
    textoSentimiento:
      'Cada vez que hablabamos y te encontrabas atendiendo la tienda, sentia felicidad de que compartas un poco de tu tiempo conmigo y me hicieras sentir especial, gracias por eso mi amor.'
  },
  {
    id: 6,
    categoria: 'Meses 5-6',
    etiqueta: 'Mes 6',
    fecha: 'Mes 6 · ¡Felices 6 Meses!',
    titulo: 'Medio año entregandote mi vida y mi corazón a ti, mi ponejita chula',
    imagen: '../img/lesli-6.jpeg',
    alt: 'Recuerdo 6 celebrando 6 meses con Lesli',
    textoCorto:
      'Una foto especial, ya que te encontrabas en una fiesta y...',
    textoSentimiento:
      'Me decias que no salías bien, pero para mi esa foto representa la belleza absoluta que tienes y lo hermosa que eres, me siento el hombre más afortunado del munto por tenerte a mi lado :3'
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
