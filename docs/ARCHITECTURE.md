# 🏗️ Arquitectura Técnica

## Flujo General

```
Usuario → Browser → HTML → CSS + JS → Animaciones GSAP → WhatsApp/Email
```

## Estructura de Carpetas Detallada

```
nexora/
│
├── 📄 *.html (8 archivos)
│   ├── index.html           # Página principal
│   ├── servicios.html       # Servicios
│   ├── portafolio.html      # Portfolio
│   ├── nosotros.html        # Equipo
│   ├── blog.html            # Recursos
│   ├── privacidad.html      # Legal
│   ├── terminos.html        # Legal
│   └── cookies.html         # Legal
│
├── 📁 assets/               # Recursos estáticos
│   │
│   ├── 📁 css/
│   │   └── styles.css       # Sistema de diseño completo
│   │       ├── Variables CSS
│   │       ├── Reset
│   │       ├── Layout
│   │       ├── Componentes
│   │       └── Responsive
│   │
│   ├── 📁 js/
│   │   └── main.js          # Interacciones
│   │       ├── GSAP animations
│   │       ├── Menu mobile
│   │       ├── Scroll effects
│   │       └── Event listeners
│   │
│   └── 📁 img/
│       └── Abstract.png     # Imágenes
│
├── 📁 docs/                 # Documentación
│   ├── DEPLOYMENT.md        # Deployment
│   ├── CUSTOMIZATION.md     # Personalización
│   ├── ARCHITECTURE.md      # Este archivo
│   └── EXTENSIONS.md        # Features avanzadas
│
├── 📄 README.md             # Documentación principal
├── 📄 .gitignore            # Archivos ignorados
└── 📄 LICENSE               # Licencia MIT
```

---

## Arquitectura CSS

### Metodología: BEM + CSS Variables

```css
/* Bloques */
.navbar { ... }
.hero { ... }
.service-card { ... }

/* Elementos */
.navbar__item { ... }
.hero__title { ... }
.service-card__icon { ... }

/* Modificadores */
.navbar--sticky { ... }
.service-card--featured { ... }
```

### Capas CSS

```css
1. Reset & Base styles
   ├── * { box-sizing }
   ├── html, body
   ├── Typography (h1-h6, p, a)
   └── Images

2. Variables CSS (Custom Properties)
   ├── Colors
   ├── Fonts
   ├── Spacing
   ├── Shadows
   └── Transitions

3. Layout
   ├── .container
   ├── Grid systems
   └── Flexbox utilities

4. Components
   ├── .navbar
   ├── .hero
   ├── .btn
   ├── .card
   └── ...etc

5. Utilities
   ├── .text-center
   ├── .m-t-20
   └── ...etc

6. Animations & Keyframes
   ├── @keyframes pulse
   ├── @keyframes fadeIn
   └── ...etc

7. Media Queries (Mobile-first)
   ├── @media (max-width: 992px)
   └── @media (max-width: 768px)
```

### Cascade & Specificity

```
Reset < Base < Variables < Layout < Components < Utilities < Inline
0-1    1-10    10-50       50-100   100-200      500         1000
```

---

## Arquitectura JavaScript

### Estructura de main.js

```javascript
// 1. DOM Selection
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// 2. GSAP Registration
gsap.registerPlugin(ScrollTrigger);

// 3. Mobile Menu Toggle
hamburger?.addEventListener('click', () => { ... });

// 4. Scroll Animations
gsap.utils.toArray('.fade-up').forEach(element => {
    ScrollTrigger.create({
        trigger: element,
        onEnter: () => element.classList.add('is-visible'),
        once: true
    });
});

// 5. Hero Animations
gsap.to('.hero-showcase', { ... });

// 6. Counter Animations
gsap.to('.counter', { ... });

// 7. Intersection Observer (fallback)
const observer = new IntersectionObserver(() => { ... });
```

### Patrón de Eventos

```javascript
// Delegación de eventos
document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    
    const action = target.dataset.action;
    handleAction(action);
});

// Listener específico
element.addEventListener('click', handler);

// Event bubbling & capturing
element.addEventListener('click', handler, { capture: true });
```

---

## HTML Semantics

### Structure

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <!-- Metadata -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="...">
    
    <!-- OG Tags (Social) -->
    <meta property="og:title" content="...">
    <meta property="og:image" content="...">
    
    <!-- Preconnect -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    
    <!-- Stylesheet -->
    <link rel="stylesheet" href="assets/css/styles.css">
    
    <!-- Title -->
    <title>Nexora — Studio Digital</title>
</head>
<body>
    <!-- Header -->
    <nav class="navbar">...</nav>
    
    <!-- Main Content -->
    <main>
        <section id="hero">...</section>
        <section id="servicios">...</section>
        <section id="portfolio">...</section>
        <!-- ...more sections -->
    </main>
    
    <!-- Footer -->
    <footer class="footer">...</footer>
    
    <!-- Scripts -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
    <script src="assets/js/main.js"></script>
</body>
</html>
```

### Semantic HTML5

```html
<!-- GOOD -->
<header>...</header>
<nav>...</nav>
<main>
    <article>
        <h1>Título</h1>
        <p>Contenido</p>
    </article>
    <aside>...</aside>
</main>
<footer>...</footer>

<!-- BAD -->
<div id="header">...</div>
<div id="nav">...</div>
<div id="main">...</div>
```

---

## Performance Optimization

### Front-end Metrics

| Métrica | Objetivo | Estado |
|---------|----------|--------|
| **Lighthouse Score** | 95+ | ✅ |
| **Core Web Vitals** | Green | ✅ |
| **Page Load** | < 2s | ✅ |
| **FCP** | < 1.8s | ✅ |
| **LCP** | < 2.5s | ✅ |

### Optimizaciones Implementadas

```html
<!-- DNS Prefetch -->
<link rel="dns-prefetch" href="https://wa.me">

<!-- Preconnect -->
<link rel="preconnect" href="https://fonts.googleapis.com">

<!-- Font Preload (si es crítica) -->
<link rel="preload" as="style" href="...">

<!-- Image Lazy Loading -->
<img src="..." loading="lazy">
```

### CSS Delivery

```css
/* Inline critical CSS en <head> */
/* Defer no-critical CSS */
<link rel="stylesheet" href="styles.css" media="print" onload="this.media='all'">
```

---

## Browser Compatibility

### Soportados

| Navegador | Versión | Estado |
|-----------|---------|--------|
| **Chrome** | 90+ | ✅ Completo |
| **Firefox** | 88+ | ✅ Completo |
| **Safari** | 14+ | ✅ Completo |
| **Edge** | 90+ | ✅ Completo |
| **Mobile Safari** | 13+ | ✅ Completo |
| **Chrome Mobile** | 90+ | ✅ Completo |

### Features no soportados

```
❌ IE 11 (CSS Grid, CSS Variables)
❌ Opera Mini
❌ Navegadores muy antiguos
```

---

## Responsive Design

### Breakpoints

```css
/* Mobile-first approach */

/* Desktop */
@media (min-width: 1200px) { ... }

/* Tablet */
@media (max-width: 992px) { ... }

/* Mobile */
@media (max-width: 768px) { ... }

/* Small Mobile */
@media (max-width: 576px) { ... }
```

### Grid & Flexbox Usage

```css
/* Hero grid */
.hero-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;  /* Desktop */
    gap: 64px;
}

@media (max-width: 992px) {
    .hero-grid {
        grid-template-columns: 1fr;  /* Tablet */
    }
}
```

---

## Animations Architecture

### GSAP Timeline

```javascript
const tl = gsap.timeline({
    scrollTrigger: {
        trigger: '.section',
        start: 'top center',
        end: 'bottom center',
        scrub: 1  // Smooth scrub
    }
});

tl.to('.element-1', { duration: 1, opacity: 1 })
  .to('.element-2', { duration: 1, x: 100 }, 0.5)
  .to('.element-3', { duration: 1, scale: 1.2 });
```

### Scroll Trigger

```javascript
ScrollTrigger.create({
    trigger: '.element',
    onEnter: () => startAnimation(),
    onLeave: () => stopAnimation(),
    onEnterBack: () => playAnimation(),
    onLeaveBack: () => reverseAnimation()
});
```

---

## Data Flow

### User Interaction

```
User Input
    ↓
JavaScript Event Listener
    ↓
Event Handler Function
    ↓
DOM Manipulation / GSAP Animation
    ↓
Visual Update
    ↓
(Optional) API Call to WhatsApp/Email
```

### Example: CTA Button Click

```javascript
// 1. User clicks button
button.addEventListener('click', (e) => {
    
    // 2. Prevent default
    e.preventDefault();
    
    // 3. Animation
    gsap.to(button, { scale: 0.95, duration: 0.2 });
    
    // 4. Action (redirect to WhatsApp)
    window.open('https://wa.me/...');
});
```

---

## SEO Architecture

### On-Page SEO

```html
<!-- 1. Title Tag -->
<title>Keyword Primario | Brand</title>

<!-- 2. Meta Description -->
<meta name="description" content="120-160 characters">

<!-- 3. Headings Hierarchy -->
<h1>Primary Heading (solo 1 por página)</h1>
<h2>Section Headings</h2>
<h3>Subsection Headings</h3>

<!-- 4. Semantic HTML -->
<article>, <section>, <header>, <main>, <footer>

<!-- 5. Internal Links -->
<a href="servicios.html">Servicios</a>

<!-- 6. Image Alt Text -->
<img src="..." alt="Descriptive text">
```

### Open Graph (Social)

```html
<meta property="og:title" content="Título para redes">
<meta property="og:description" content="Descripción">
<meta property="og:image" content="URL imagen 1200x630">
<meta property="og:url" content="https://tudominio.com">
<meta property="og:type" content="website">
```

---

## Security Considerations

### HTTPS

✅ Requerido para:
- Formularios
- Analytics
- APIs
- Cookies

### Content Security Policy

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self' cdnjs.cloudflare.com; style-src 'self' fonts.googleapis.com;">
```

### No sensitive data

```javascript
// ❌ NEVER do this
const apiKey = 'sk_live_xyz123';
const secret = 'password123';

// ✅ Use environment variables (backend only)
```

---

## Maintenance & Updates

### Regular Tasks

```
Weekly:
- Check analytics
- Monitor errors

Monthly:
- Update dependencies (if using Node)
- Test on new browser versions
- Review performance metrics

Quarterly:
- Update content
- Refresh testimonials
- Review SEO rankings
```

### Version Control

```bash
# Commits semánticos
git commit -m "feat: add new portfolio case"
git commit -m "fix: mobile menu bug"
git commit -m "docs: update README"
git commit -m "style: refactor CSS"
```

---

**Última actualización:** Abril 17, 2026

¿Preguntas técnicas? Contacta: hola@nexora.studio
