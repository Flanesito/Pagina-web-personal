# 🌸 6 Meses con Lesli — Sitio Web Personal Estático

Sitio web estático profesional (HTML5, CSS3 modular y JavaScript puro, **sin inicio de sesión ni servidor**) diseñado en paleta **Atardecer Pastel** (blanco, rosa predominante, verde salvia y café cocoa suave), listo para publicarse directamente en **GitHub Pages** y compartirse mediante un enlace público.

---

## 📁 Arquitectura de Carpetas

```text
Pagina web personal/
├── index.html                    # Portada animada + Tarjetas KPI con fotos + Accesos directos
├── README.md                     # Esta guía de uso y arquitectura
├── pages/
│   ├── recuerdos.html            # Galería "Bellos Recuerdos" (tarjetas 50/50 -> 100% al hover)
│   ├── agradecimiento.html       # Carta por los 6 meses (5 ideas editables + línea del tiempo)
│   └── buebito-chopesa.html      # Quiz sin respuestas incorrectas + Regalo oculto + Mensaje flotante
├── css/
│   ├── variables.css             # Design Tokens (colores, fuentes, sombras, curvas de animación)
│   ├── base.css                  # Reset moderno, tipografía cursiva legible y fondos atardecer
│   ├── animations.css            # Keyframes, scroll reveal, latido del corazón azul pastel y confeti
│   ├── components.css            # Navbar, botones, KPIs, tarjetas de recuerdos y lightbox
│   └── pages.css                 # Estilos específicos por sección
├── js/
│   ├── main.js                   # Menú móvil, IntersectionObserver, count-up KPIs y partículas
│   ├── recuerdos-data.js         # ✏️ ARCHIVO CENTRAL PARA EDITAR TUS FOTOS Y TEXTOS DE RECUERDOS
│   ├── recuerdos.js              # Renderizador de tarjetas 50/50 -> 100% + filtros + Lightbox
│   └── buebito.js                # Cuestionario cariñoso + desbloqueo animado del regalo
└── img/
    ├── recuerdo-1.svg ... 6.svg  # Imágenes temporales estéticas (reemplázalas por tus fotos reales)
    └── buebito-chopesa.svg       # Imagen temporal del regalo (reemplázala por tu código de regalo)
```

---

## ✏️ Cómo Personalizar Tus Textos y Fotos

1. **Tus fotos en `img/`**:
   - Copia tus fotografías (`.jpg`, `.png` o `.webp`) dentro de la carpeta `img/`.
   - Usa nombres simples en minúsculas sin espacios ni acentos (ejemplo: `foto-cita-1.jpg`, `regalo-codigo.png`) para evitar errores en **GitHub Pages**.
2. **Portada (`index.html`)**:
   - Busca los comentarios `✏️` para escribir tu mensaje de bienvenida, actualizar las miniaturas de las tarjetas KPI (`src="./img/..."`) y personalizar las mini frases.
3. **Bellos Recuerdos (`js/recuerdos-data.js`)**:
   - Edita cada objeto en `window.RECUERDOS_DATA`: cambia `imagen` (`../img/tu-foto.jpg`), `fecha`, `titulo`, `textoCorto` (mitad inferior) y `textoSentimiento` (texto extra que se revela sobre la imagen completa al pasar el cursor).
   - Para agregar más recuerdos, simplemente duplica un bloque `{ ... },` al final de la lista.
4. **Agradecimiento (`pages/agradecimiento.html`)**:
   - Adapta las **5 ideas sugeridas** con tus propias palabras y firma con tu nombre. También puedes rellenar los 6 recuadros de la línea de tiempo (Mes 1 a Mes 6).
5. **Regalo "Buebito Chopesa" (`pages/buebito-chopesa.html` y `js/buebito.js`)**:
   - En `pages/buebito-chopesa.html`, cambia `src="../img/buebito-chopesa.svg"` por la ruta de la imagen de tu código de regalo (ej. `src="../img/mi-regalo.png"`).
   - Si deseas agregar o cambiar preguntas del minijuego, edita el arreglo `QUIZ_QUESTIONS` en `js/buebito.js`.

---

## 🚀 Cómo Subirlo a GitHub Pages (Gratis y Sin Login)

1. Crea un repositorio nuevo en GitHub (por ejemplo: `6-meses-lesli`).
2. Sube todos los archivos y subcarpetas conservando exactamente la misma estructura (`index.html` debe quedar en la raíz del repositorio).
3. Entra a **Settings → Pages** en tu repositorio de GitHub.
4. En **Build and deployment → Source**, elige **Deploy from a branch**.
5. Selecciona la rama `main` y carpeta `/ (root)`, luego presiona **Save**.
6. En 1–2 minutos GitHub te entregará tu enlace público listo para enviárselo a Lesli.
