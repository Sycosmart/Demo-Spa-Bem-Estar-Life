# Bem Estar Life · Detox Corporal

Demo de sitio web para **Bem Estar Life**, un centro de detox corporal en
**Santa Cruz de la Sierra, Bolivia**. Diseño original (no plantilla), con una
identidad de marca premium y enfoque en tratamientos de desintoxicación y moldeo
corporal.

## Características

- **Identidad de marca** — wordmark editorial, paleta de selva tropical
  (verde bosque, terracota, dorado bruñido) y tipografía Cormorant Garamond + Jost.
- **Menú de tratamientos real** — drenaje linfático, maderoterapia reductora,
  envoltura detox, masaje reductor anticelulítico y facial purificante, con precios
  en bolivianos.
- **Reserva por WhatsApp** — el formulario arma un mensaje con los datos y abre
  WhatsApp listo para enviar (sin backend). Ideal como versión "starter" antes de
  un sistema de reservas completo.
- **Interacciones premium** — preloader, nav adhesivo con scrim, menú móvil,
  animaciones de scroll, contadores animados.
- **Responsive** y con soporte para `prefers-reduced-motion`.
- **Sin dependencias** — HTML, CSS y JS puro. Solo Google Fonts.

## Estructura

```
bem-estar-life/
├── index.html          # Marcado semántico de una sola página
├── css/
│   └── styles.css       # Sistema de diseño + layout (tokens, componentes)
├── js/
│   └── main.js          # Interacciones (reveal, nav, contadores, WhatsApp)
├── assets/              # (reservado para imágenes propias)
└── README.md
```

## Configuración

- **Número de WhatsApp:** editá la constante `WHATSAPP_NUMBER` al inicio del
  bloque del formulario en [`js/main.js`](js/main.js) — formato internacional,
  solo dígitos (ej. `59170012345`).
- **Imágenes:** actualmente cargan desde Unsplash como marcadores. Para producción,
  reemplazá por fotografía propia del local en `assets/`.
- **Contenido** (precios, dirección, teléfono) es de demostración.

## Uso

Abrí `index.html` en el navegador, o serví la carpeta:

```bash
npx serve bem-estar-life
```
