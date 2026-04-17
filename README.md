# Valencia Tierra Aventuras — V2

Web oficial de Valencia Tierra Aventuras. Vías ferratas, barranquismo y kayak en la Comunitat Valenciana con guía certificado.

**Aventura real. Sin filtros.**

---

## Stack

- **HTML5** semántico
- **CSS3** vanilla con custom properties (sistema visual "Roca Viva")
- **JavaScript** vanilla (sin frameworks ni dependencias)
- **Google Fonts**: Bebas Neue, Spectral, DM Mono

Sin build step. Sin node_modules. Listo para servir como archivos estáticos en cualquier hosting.

---

## Estructura

```
V2/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── main.css
    ├── js/
    │   └── main.js
    └── img/
        ├── via-ferrata.jpg    (pendiente)
        ├── barranquismo.jpg   (pendiente)
        ├── kayak.jpg          (pendiente)
        ├── multiaventura.jpg  (pendiente)
        └── juan-guia.jpg      (pendiente)
```

---

## Sistema visual — "Roca Viva"

Editorial de montaña oscuro. Rawness natural. Outdoor magazine.

| Token | Valor |
|---|---|
| Fondo primario | `#0C0D0A` — Carbón Profundo |
| Fondo secundario | `#161814` — Pizarra Oscura |
| Acento | `#E8611A` — Naranja Roca |
| Texto | `#F2EDE6` — Blanco Calizo |
| Texto secundario | `#9A9488` — Gris Piedra |

**Tipografías:**
- Display: **Bebas Neue** — headlines, cifras, botones
- Body: **Spectral** — párrafos, testimonios, formulario
- Mono: **DM Mono** — datos técnicos, labels, metadatos

Todas las variables están definidas en `:root` de `assets/css/main.css`.

---

## Ejecutar en local

Opción 1 — abrir directamente:
```
doble click en index.html
```

Opción 2 — servidor estático (recomendado para formularios y fetch):
```bash
# Python 3
python -m http.server 8000

# Node
npx serve

# PHP
php -S localhost:8000
```

Luego abrir `http://localhost:8000`.

---

## Imágenes pendientes

El usuario debe proporcionar las siguientes imágenes en `assets/img/`:

| Archivo | Recomendación |
|---|---|
| `via-ferrata.jpg` | Foto real en vía ferrata, formato 4:3, min 1200×900px |
| `barranquismo.jpg` | Rappel o salto en barranco, mismo formato |
| `kayak.jpg` | Grupo remando, mismo formato |
| `multiaventura.jpg` | Grupo en acción, mismo formato |
| `juan-guia.jpg` | Juan Cócera en acción (no estudio), formato 4:5 vertical, min 1000×1250px |

**Optimización:** convertir a WebP con calidad 80 y peso máximo 400KB por imagen. Herramientas: [Squoosh](https://squoosh.app), `cwebp`, ImageOptim.

**Fallback:** mientras no existan las imágenes, el CSS muestra un gradient oscuro en su lugar sin romper el layout.

---

## Integración del formulario

Actualmente `main.js` solo valida campos y muestra mensaje de éxito visual. Para enviarlo de verdad, opciones:

1. **EmailJS** (más simple, sin backend):
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser/dist/email.min.js"></script>
   ```
   Reemplazar el bloque `// TODO` en `main.js` por `emailjs.send(...)`.

2. **Formspree / Getform / Basin** (servicio gestionado):
   Cambiar el `<form>` a `action="https://formspree.io/f/XXXXX" method="POST"` y quitar el `e.preventDefault()`.

3. **Backend propio** (PHP, Node, etc.): endpoint POST que reciba los campos y envíe email al correo de Juan.

---

## Checklist pre-deploy

- [ ] Reemplazar las 5 imágenes en `assets/img/`
- [ ] Verificar número de WhatsApp (`34679126602`) en todos los enlaces
- [ ] Conectar formulario a EmailJS / Formspree / backend
- [ ] Añadir URLs reales de Instagram y Facebook en el footer
- [ ] Completar páginas de política de privacidad y aviso legal (enlaces actualmente a `#`)
- [ ] Añadir `robots.txt` y `sitemap.xml` si se quiere indexación SEO
- [ ] Instalar Google Analytics / Plausible si procede
- [ ] Optimizar imágenes a WebP
- [ ] Generar favicon y añadir en `<head>`
- [ ] Añadir metadatos Open Graph con imagen (`og:image`) para redes sociales
- [ ] Probar en Lighthouse: objetivo Performance >90, A11y >95, SEO >90
- [ ] Verificar responsive en dispositivos reales (no solo DevTools)

---

## Accesibilidad

- Contraste AA verificado en textos principales
- Navegación por teclado funcional (Tab, Escape para cerrar menú móvil)
- Focus visible con outline naranja
- `prefers-reduced-motion` respetado: anima­ciones deshabilitadas si el usuario lo solicita
- Roles ARIA en navegación, secciones y form
- Alt text descriptivo en imágenes

---

## Licencia

© 2025 Juan Cócera — Valencia Tierra Aventuras. Todos los derechos reservados.
