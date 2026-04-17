# 🎨 Nexora — Studio Digital de Diseño y Desarrollo Web

Landing page y sitio web profesional de **Nexora**, un studio digital especializado en diseño UX/UI, desarrollo web, e-commerce y crecimiento digital.

![HTML5](https://img.shields.io/badge/HTML5-E34C26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=flat&logo=greensock&logoColor=white)

## 📋 Tabla de Contenidos

- [Descripción](#descripción)
- [Características](#características)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Tecnologías](#tecnologías)
- [Instalación y Uso](#instalación-y-uso)
- [Páginas Disponibles](#páginas-disponibles)
- [Personalización](#personalización)
- [Deployment](#deployment)
- [Documentación](#documentación)
- [Licencia](#licencia)

## 📝 Descripción

Nexora es un sitio web profesional, moderno y altamente optimizado para conversión. Diseñado con enfoque en:

- ✅ **Diseño Editorial Premium** — Paleta cálida, tipografía de alto contraste
- ✅ **Responsive & Mobile-First** — Funciona perfectamente en cualquier dispositivo
- ✅ **Animaciones Suaves** — GSAP + ScrollTrigger para experiencias inmersivas
- ✅ **Optimizado para Conversión** — CTAs estratégicos, WhatsApp integrado
- ✅ **SEO Friendly** — Meta tags, Open Graph, structured data
- ✅ **Performance** — Carga rápida, Lighthouse 95+

## ✨ Características

### Componentes Principales

- **Hero Section** — Propuesta de valor con CTA destacado
- **Social Proof** — Métricas y testimonios verificados
- **Servicios** — Cards detalladas con características
- **Portfolio** — Casos de éxito con resultados
- **Pricing** — Planes transparentes (Starter, Growth, Scale)
- **Testimonios** — Reseñas de clientes con ratings
- **Blog/Recursos** — Artículos y guías
- **FAQ** — Preguntas frecuentes interactivas
- **Footer** — Información de contacto y links legales

### Páginas Incluidas

1. **index.html** — Página principal
2. **servicios.html** — Servicios detallados
3. **portafolio.html** — Casos de éxito
4. **nosotros.html** — Sobre el equipo
5. **blog.html** — Recursos y artículos
6. **privacidad.html** — Política de privacidad
7. **terminos.html** — Términos y condiciones
8. **cookies.html** — Política de cookies

## 🏗️ Estructura del Proyecto

```
nexora/
├── 📄 index.html              # Página principal
├── 📄 servicios.html          # Servicios detallados
├── 📄 portafolio.html         # Portfolio de proyectos
├── 📄 nosotros.html           # Acerca de nosotros
├── 📄 blog.html               # Blog/Recursos
├── 📄 privacidad.html         # Política de privacidad
├── 📄 terminos.html           # Términos de servicio
├── 📄 cookies.html            # Política de cookies
│
├── 📁 assets/
│   ├── css/
│   │   └── styles.css         # Sistema de diseño completo
│   ├── js/
│   │   └── main.js            # Interacciones y animaciones
│   └── img/
│       └── Abstract.png       # Imágenes/recursos
│
├── 📁 docs/
│   ├── DEPLOYMENT.md          # Guía de deployment
│   ├── CUSTOMIZATION.md       # Guía de personalización
│   ├── EXTENSIONS.md          # Features avanzadas
│   └── ARCHITECTURE.md        # Arquitectura técnica
│
├── 📄 .gitignore              # Archivos ignorados en Git
├── 📄 README.md               # Este archivo
└── 📄 LICENSE                 # Licencia del proyecto
```

## 🚀 Tecnologías

### Frontend Stack

| Tecnología | Versión | Propósito |
|-----------|---------|----------|
| **HTML5** | - | Estructura semántica |
| **CSS3** | - | Estilos, variables, responsive |
| **JavaScript** | ES6+ | Vanilla JS (sin frameworks) |
| **GSAP** | 3.12.2 | Animaciones avanzadas |
| **ScrollTrigger** | 3.12.2 | Scroll-based animations |
| **Google Fonts** | - | Tipografía (Space Grotesk, Inter) |

### Herramientas & Services

- **Version Control** — Git & GitHub
- **Analytics** — Google Analytics
- **Ads** — Facebook Pixel, Google Ads
- **Communication** — WhatsApp Web API
- **Hosting** — Vercel, Netlify o servidor propio

## 📥 Instalación y Uso

### Opción 1: Directamente en el navegador (sin servidor)

```bash
# Simplemente abre el archivo en tu navegador
open index.html
```

O arrastra `index.html` a tu navegador.

### Opción 2: Con servidor local (recomendado)

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js
npx http-server

# Con VS Code Live Server
# Haz clic derecho en index.html > "Open with Live Server"
```

Luego accede a: `http://localhost:8000`

## 📄 Páginas Disponibles

### Estructura de URLs

```
/                    → Página principal (index.html)
/servicios.html      → Servicios
/portafolio.html     → Portfolio
/nosotros.html       → Acerca de nosotros
/blog.html           → Blog/Recursos
/privacidad.html     → Política de privacidad
/terminos.html       → Términos de servicio
/cookies.html        → Política de cookies
```

## ⚙️ Personalización

### Cambiar Información de Contacto

**Busca y reemplaza estas referencias:**

1. **WhatsApp** — `527352434405` → tu número (sin +)
   ```html
   <a href="https://wa.me/527352434405?text=...">
   ```

2. **Email** — `hola@nexora.studio` → tu email
   ```html
   <a href="mailto:hola@nexora.studio">
   ```

3. **Ubicación** — `Ciudad de México` → tu ciudad

### Cambiar Identidad de Marca

**En `index.html` y todas las páginas:**

1. Cambiar nombre: `Nexora` → tu nombre
2. Cambiar logo: `<span class="logo-mark">N</span>` → tu inicial
3. Cambiar descripción: `<meta name="description" content="...">`

### Personalizar Colores

**En `assets/css/styles.css`, modifica:**

```css
:root {
    --brand: #FF4D1F;           /* Color principal */
    --brand-dark: #D63A0F;      /* Color oscuro */
    --brand-soft: #FFE5DC;      /* Color suave */
    --accent: #1E2A4F;          /* Acento */
    /* ... más colores */
}
```

### Actualizar Contenido

- **Servicios** — Modifica `servicios.html`
- **Portfolio** — Modifica `portafolio.html`
- **Testimonios** — Busca `.testimonial-card` en HTML
- **Precios** — Busca `.price-card` en HTML
- **Equipo** — Modifica sección `<!-- TEAM -->` en `nosotros.html`

**Ver:** [📖 Guía completa de personalización](./docs/CUSTOMIZATION.md)

## 🚀 Deployment

### Opción 1: Vercel (Recomendado - Gratis)

```bash
npm i -g vercel
vercel
```

### Opción 2: Netlify

```bash
npm run build  # Si tienes build script
# O sube directamente los archivos en netlify.com
```

### Opción 3: GitHub Pages

```bash
# En el repositorio: Settings → Pages → Source: main branch → /root
```

### Opción 4: Servidor propio (Apache, Nginx)

```bash
# Sube toda la carpeta a tu servidor web
scp -r ./* usuario@servidor:/var/www/nexora/
```

**Ver:** [📖 Guía de deployment completa](./docs/DEPLOYMENT.md)

## 📚 Documentación

En la carpeta `docs/` encontrarás:

- **[DEPLOYMENT.md](./docs/DEPLOYMENT.md)** — Cómo subir a producción
- **[CUSTOMIZATION.md](./docs/CUSTOMIZATION.md)** — Personalización completa
- **[EXTENSIONS.md](./docs/EXTENSIONS.md)** — Agregar features avanzadas
- **[ARCHITECTURE.md](./docs/ARCHITECTURE.md)** — Arquitectura técnica

## 🎨 Sistema de Diseño

### Paleta de Colores

```
Primario:     #FF4D1F (Naranja)
Oscuro:       #D63A0F
Suave:        #FFE5DC

Acento:       #1E2A4F (Azul oscuro)
Éxito:        #0F766E (Verde)

Fondo:        #FAFAF5 (Crema)
Superficie:   #FFFFFF (Blanco)
Texto:        #0A0A0A (Negro)
```

### Tipografía

- **Display:** Space Grotesk (700)
- **Body:** Inter (300-700)

### Spacing

- **Container:** max-width 1200px
- **Gap:** 24-64px
- **Radius:** 14px - 32px

**Ver:** Estilos completos en `assets/css/styles.css`

## 🔍 SEO & Performance

### Meta Tags Implementados

✅ Title, Description
✅ Open Graph (Facebook)
✅ Twitter Card
✅ Favicon
✅ Theme Color
✅ Preconnect a servicios externos

### Optimizaciones

✅ CSS minificado
✅ Lazy loading de imágenes
✅ Preload de fuentes críticas
✅ DNS prefetch
✅ Mobile-first responsive
✅ Lighthouse 95+

## 📞 Soporte y Contacto

- **Email:** hola@nexora.studio
- **WhatsApp:** +52 735 243 4405
- **Ubicación:** Ciudad de México, México

## 📄 Licencia

Este proyecto está bajo licencia MIT. Puedes usarlo libremente en proyectos personales y comerciales.

Ver: [LICENSE](./LICENSE)

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/mejora`)
3. Commit tus cambios (`git commit -m 'Add mejora'`)
4. Push a la rama (`git push origin feature/mejora`)
5. Abre un Pull Request

## ⭐ Créditos

Diseñado y desarrollado por **Nexora Studio** — Soluciones digitales premium.

Tecnologías: GSAP, Google Fonts, Normalize.css

## 📝 Changelog

### v1.0.0 (Abril 2026)

- ✅ Lanzamiento inicial
- ✅ 8 páginas principales
- ✅ Todas las políticas legales
- ✅ Sistema de diseño completo
- ✅ Animaciones GSAP
- ✅ 100% responsive
- ✅ Optimizado para conversión

---

**Última actualización:** Abril 17, 2026

**⭐ Si te gusta este proyecto, no olvides darle una estrella en GitHub!**

En `assets/css/styles.css`, líneas 1-19:
```css
--primary: #00ff88;     /* Verde neón */
--secondary: #00d4ff;   /* Azul eléctrico */
--bg-dark: #0a0e27;     /* Fondo oscuro */
```

### Cambiar imágenes del portfolio
Reemplaza `assets/img/Abstract.png` con imágenes reales de tus proyectos.

## Despliegue

Compatible con cualquier hosting estático:
- **GitHub Pages**: sube el repositorio y activa Pages
- **Netlify / Vercel**: arrastra la carpeta
- **cPanel**: sube los archivos por FTP

## Rendimiento

- Lazy loading en imágenes
- Preconnect a fuentes y CDN
- Animaciones pausadas cuando la pestaña no es visible
- Partículas y efectos pesados desactivados en móvil
- `prefers-reduced-motion` respetado

---

&copy; 2026 DevWeb. Todos los derechos reservados.
