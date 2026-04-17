# ⚙️ Guía de Personalización

## 1. Información de Contacto

### Cambiar WhatsApp

Busca `527352434405` en todos los archivos HTML y reemplázalo con tu número:

```html
<!-- ANTES -->
<a href="https://wa.me/527352434405?text=Hola%20Nexora!">

<!-- DESPUÉS -->
<a href="https://wa.me/5491123456789?text=Hola%20Mi%20Empresa!">
```

**Archivos a actualizar:**
- `index.html` (Hero, CTA, Footer)
- `servicios.html` (Footer)
- `portafolio.html` (Footer)
- `blog.html` (Footer)
- `nosotros.html` (Footer)
- `privacidad.html` (Footer)
- `terminos.html` (Footer)
- `cookies.html` (Footer)

**Formato:** Número sin + (ej: `5491123456789` para Argentina)

### Cambiar Email

Busca `hola@nexora.studio` y reemplázalo:

```html
<!-- ANTES -->
<a href="mailto:hola@nexora.studio">

<!-- DESPUÉS -->
<a href="mailto:tuemial@tuempresa.com">
```

### Cambiar Ubicación

Busca `Ciudad de México` y reemplázalo con tu ciudad/país.

---

## 2. Identidad de Marca

### Nombre de la Empresa

Busca `Nexora` en todos los archivos:

```html
<!-- Logo -->
<span class="logo-text">Nexora</span> → <span class="logo-text">Mi Empresa</span>

<!-- Meta tags -->
<title>Nexora — Studio Digital...</title> → <title>Mi Empresa — ...</title>

<!-- Footer -->
<span class="logo-text">Nexora</span> → <span class="logo-text">Mi Empresa</span>
```

### Logo

En `index.html`, línea ~75:

```html
<!-- ANTES -->
<a href="index.html" class="logo">
    <span class="logo-mark">N</span>
    <span class="logo-text">Nexora</span>
</a>

<!-- DESPUÉS -->
<a href="index.html" class="logo">
    <span class="logo-mark">T</span>  <!-- Tu inicial -->
    <span class="logo-text">Tu Empresa</span>
</a>
```

### Favicon

```html
<!-- Cambiar en <head> de todos los .html -->
<link rel="icon" href="data:image/svg+xml,<svg xmlns='...' viewBox='0 0 32 32'><rect fill='%23FF4D1F'/><text>T</text></svg>">
```

---

## 3. Colores Personalizados

### Sistema de Colores

En `assets/css/styles.css`, líneas ~8-25:

```css
:root {
    /* Colores de marca */
    --brand: #FF4D1F;           /* Naranja → Tu color primario */
    --brand-dark: #D63A0F;      /* Oscuro → Más oscuro */
    --brand-soft: #FFE5DC;      /* Suave → Versión clara */
    --brand-glow: rgba(255, 77, 31, 0.12);

    /* Otros colores */
    --accent: #1E2A4F;          /* Azul oscuro (no cambiar mucho) */
    --accent-soft: #E8EAF4;
    --success: #0F766E;         /* Verde (para checks/success) */
    --success-soft: #D1FAE5;

    /* Tonos neutrales (dejar como está) */
    --bg: #FAFAF5;              /* Fondo */
    --surface: #FFFFFF;         /* Superficie */
    --ink: #0A0A0A;             /* Texto */
}
```

### Ejemplo: Cambiar a Azul

```css
:root {
    --brand: #0066CC;           /* Azul primario */
    --brand-dark: #004499;      /* Más oscuro */
    --brand-soft: #E6F2FF;      /* Muy claro */
    --brand-glow: rgba(0, 102, 204, 0.12);
}
```

### Verificar cambios

Después de modificar, verifica que los colores se vean bien en:
- Botones
- Links
- Hover states
- Lineas decorativas
- Checkmarks en listas

---

## 4. Contenido de Páginas

### Página Principal (index.html)

#### Hero Section (línea ~76)

```html
<!-- Cambiar headline -->
<h1 class="hero-title">
    Diseñamos webs que <span class="accent">venden</span>...
</h1>

<!-- Cambiar subtitle -->
<p class="hero-subtitle">
    Somos un studio digital enfocado en marcas ambiciosas...
</p>
```

#### Meta Tags (línea ~7)

```html
<meta name="description" content="Tu descripción SEO">
<meta property="og:title" content="Tu Título">
<meta property="og:description" content="Tu descripción">
```

#### Servicios (línea ~118)

```html
<div class="service-card service-card-1">
    <div class="service-icon">...</div>
    <h3 class="service-title">Diseño UX/UI</h3>  <!-- Cambiar -->
    <p class="service-desc">...</p>  <!-- Cambiar -->
    <ul class="service-features">
        <li>Feature 1</li>  <!-- Cambiar -->
        <li>Feature 2</li>
    </ul>
</div>
```

#### Precios (línea ~410)

Cambia nombres, precios y características de los planes:

```html
<div class="price-card">
    <div class="price-name">Starter</div>
    <div class="price-amount">
        <span class="price-val">$18,900</span>
    </div>
    <ul class="price-features">
        <li>Feature 1</li>
        <li>Feature 2</li>
    </ul>
</div>
```

### Página de Servicios (servicios.html)

Modifica cada `service-card` con tu información.

### Página de Portfolio (portafolio.html)

Modifica cada `portfolio-item` con tus casos:

```html
<div class="portfolio-item">
    <div class="portfolio-visual">
        <img src="assets/img/Abstract.png">
    </div>
    <div class="portfolio-content">
        <h3>Nombre del Proyecto</h3>
        <p>Descripción breve</p>
        <div class="portfolio-stats">
            <span>Aumento: +300%</span>
        </div>
    </div>
</div>
```

### Página Nosotros (nosotros.html)

#### Historia (línea ~70)

```html
<h2>Empezamos queriendo hacer las cosas diferente.</h2>
<p>Nexora nació en 2022 porque...</p>  <!-- Cambiar -->
```

#### Equipo (línea ~150)

```html
<div class="team-card">
    <div class="team-avatar a1">IQ</div>
    <h3 class="team-name">Irvin Quintanar</h3>
    <p class="team-role">Founder &amp; Lead Developer</p>
    <p class="team-bio">Descripción...</p>
</div>
```

---

## 5. Configuraciones SEO

### Meta Tags Principales

```html
<!-- En el <head> de cada página -->
<title>Título | Tu Empresa</title>
<meta name="description" content="Descripción (150-160 caracteres)">
<meta property="og:title" content="Título para redes">
<meta property="og:description" content="Descripción para redes">
<meta property="og:image" content="URL a imagen 1200x630">
```

### Keywords

Agrega keywords naturales en:
- Títulos (H1, H2)
- Primeros párrafos
- Alt de imágenes
- Meta description

---

## 6. Personalizar Tipografía

En `assets/css/styles.css`:

```css
/* Para cambiar fuentes, modifica estas líneas: */
--font-display: 'Space Grotesk', sans-serif;  /* Para títulos */
--font-body: 'Inter', sans-serif;             /* Para párrafos */
```

**Alternativas recomendadas:**

```css
/* Moderna */
--font-display: 'Poppins', sans-serif;
--font-body: 'Lato', sans-serif;

/* Profesional */
--font-display: 'Roboto Slab', serif;
--font-body: 'Open Sans', sans-serif;

/* Editorial */
--font-display: 'Playfair Display', serif;
--font-body: 'Lora', serif;
```

---

## 7. Testimonios

En cada página busca `.testimonial-card`:

```html
<div class="testimonial-card">
    <div class="stars">★★★★★</div>
    <p class="testimonial-text">"Texto del testimonial..."</p>
    <div class="testimonial-author">
        <div class="author-avatar a1">MC</div>
        <div>
            <p class="author-name">Nombre Completo</p>
            <p class="author-role">Cargo, Empresa</p>
        </div>
    </div>
</div>
```

---

## 8. Animaciones

### Deshabilitar animaciones (para sitios más simples)

En `assets/js/main.js`, comenta la sección GSAP:

```javascript
// gsap.registerPlugin(ScrollTrigger);
// Animaciones comentadas...
```

### Cambiar velocidad de animaciones

En `main.js`, busca y modifica:

```javascript
duration: 0.8  // 0.5 = más rápido, 1.5 = más lento
```

---

## 9. Imágenes

### Dónde poner imágenes

```
assets/img/
├── Abstract.png          (actualmente)
├── hero-image.png        (nueva)
├── portfolio-1.jpg
├── portfolio-2.jpg
└── team-photo.jpg
```

### Usar imágenes

```html
<img src="assets/img/nombre-imagen.jpg" alt="Descripción">
```

### Optimizar imágenes

```bash
# Compress PNG/JPG
npm i -g imagemin-cli
imagemin assets/img/* --out-dir=assets/img
```

---

## 10. Botones CTA

### Cambiar textos de botones

Busca `.btn` y modifica:

```html
<!-- ANTES -->
<a href="#" class="btn btn-primary">Agendar llamada gratis</a>

<!-- DESPUÉS -->
<a href="#" class="btn btn-primary">Solicita tu propuesta</a>
```

### Cambiar color de botón

```html
<!-- Primary (naranja) -->
<a class="btn btn-primary">Botón Primario</a>

<!-- Secondary (gris) -->
<a class="btn btn-secondary">Botón Secundario</a>

<!-- Custom color -->
<a class="btn" style="background: #0066CC;">Botón Personalizado</a>
```

---

## Checklist de Personalización

```
□ Cambiar WhatsApp por el tuyo
□ Cambiar email
□ Cambiar ubicación
□ Cambiar nombre de empresa
□ Cambiar logo inicial
□ Actualizar colores de marca
□ Cambiar textos de hero
□ Actualizar servicios
□ Cambiar precios
□ Actualizar portfolio
□ Cambiar equipo/testimonios
□ Actualizar meta tags SEO
□ Revisar todos los links
□ Testear en móvil
□ Cambiar favicon
□ Cambiar favicon en todas las páginas
□ Revisión final de colores
```

---

Última actualización: Abril 17, 2026

¿Necesitas ayuda? Contacta: hola@nexora.studio
