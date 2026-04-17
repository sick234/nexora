# 🚀 Features Avanzadas & Extensiones

Aquí encontrarás cómo agregar funcionalidades adicionales a tu sitio.

---

## 1. Formulario de Contacto Funcional

### Con Backend (Node.js + Express)

**archivo: `server.js`**

```javascript
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

app.post('/api/contact', async (req, res) => {
    const { name, email, message } = req.body;

    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            subject: `Nuevo mensaje de ${name}`,
            html: `<p>${message}</p><p>De: ${email}</p>`
        });

        res.json({ success: true, message: 'Email enviado' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => console.log('Server running on port 3000'));
```

**En HTML:**

```html
<form id="contactForm">
    <input type="text" name="name" placeholder="Nombre" required>
    <input type="email" name="email" placeholder="Email" required>
    <textarea name="message" placeholder="Mensaje" required></textarea>
    <button type="submit">Enviar</button>
</form>

<script>
document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            alert('Mensaje enviado exitosamente');
            e.target.reset();
        }
    } catch (error) {
        console.error('Error:', error);
    }
});
</script>
```

---

## 2. Slider/Carrusel

### Con Swiper.js

**En `<head>`:**

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@10/swiper-bundle.min.css">
```

**HTML:**

```html
<div class="swiper testimonials-slider">
    <div class="swiper-wrapper">
        <div class="swiper-slide">
            <div class="testimonial-card">...</div>
        </div>
        <div class="swiper-slide">
            <div class="testimonial-card">...</div>
        </div>
    </div>
    <div class="swiper-pagination"></div>
</div>

<script src="https://cdn.jsdelivr.net/npm/swiper@10/swiper-bundle.min.js"></script>
<script>
const swiper = new Swiper('.testimonials-slider', {
    slidesPerView: 1,
    spaceBetween: 30,
    pagination: { el: '.swiper-pagination' },
    breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
    }
});
</script>
```

---

## 3. Modal/Popup

**CSS:**

```css
.modal {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    justify-content: center;
    align-items: center;
    z-index: 1000;
}

.modal.active {
    display: flex;
}

.modal-content {
    background: white;
    padding: 40px;
    border-radius: 14px;
    max-width: 500px;
    position: relative;
}

.modal-close {
    position: absolute;
    top: 20px;
    right: 20px;
    cursor: pointer;
    font-size: 24px;
}
```

**JavaScript:**

```javascript
const modal = document.querySelector('.modal');
const openBtn = document.querySelector('.open-modal');
const closeBtn = document.querySelector('.modal-close');

openBtn?.addEventListener('click', () => modal.classList.add('active'));
closeBtn?.addEventListener('click', () => modal.classList.remove('active'));
modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
});
```

---

## 4. Newsletter Signup

### Con Mailchimp

```html
<!-- Mailchimp embed -->
<div id="mc_embed_shell">
    <form action="https://tudominio.us21.list-manage.com/subscribe/post"
          method="post" id="mc-embedded-subscribe-form">
        <input type="email" name="EMAIL" placeholder="tu@email.com" required>
        <button type="submit" name="subscribe">Suscribir</button>
    </form>
</div>

<script src="//s3.amazonaws.com/downloads.mailchimp.com/js/mc-validate.js"></script>
```

---

## 5. Búsqueda en el Sitio

```javascript
const searchInput = document.querySelector('#search');
const searchResults = document.querySelector('#search-results');

const pages = [
    { title: 'Servicios', url: 'servicios.html' },
    { title: 'Portfolio', url: 'portafolio.html' },
    { title: 'Blog', url: 'blog.html' }
];

searchInput?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const results = pages.filter(p => p.title.toLowerCase().includes(query));
    
    searchResults.innerHTML = results.map(r => 
        `<a href="${r.url}">${r.title}</a>`
    ).join('');
});
```

---

## 6. Dark Mode

**CSS:**

```css
@media (prefers-color-scheme: dark) {
    :root {
        --bg: #1a1a1a;
        --surface: #2a2a2a;
        --ink: #e8e8e8;
        --ink-2: #b8b8b8;
    }
}

/* Manual toggle */
body.dark-mode {
    --bg: #1a1a1a;
    --surface: #2a2a2a;
    --ink: #e8e8e8;
}
```

**JavaScript:**

```javascript
const darkModeToggle = document.querySelector('.dark-mode-toggle');

darkModeToggle?.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
});

// Aplicar preferencia guardada
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}
```

---

## 7. Lazy Loading de Imágenes

```html
<!-- Native lazy loading -->
<img src="..." loading="lazy" alt="...">

<!-- O con Intersection Observer -->
<img class="lazy" data-src="..." alt="...">

<script>
const images = document.querySelectorAll('img.lazy');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.src = entry.target.dataset.src;
            entry.target.classList.remove('lazy');
            imageObserver.unobserve(entry.target);
        }
    });
});

images.forEach(img => imageObserver.observe(img));
</script>
```

---

## 8. Contador Animado

```html
<div class="counter" data-target="120">0</div>

<script>
gsap.to('.counter', {
    textContent: '120',
    duration: 2,
    scrollTrigger: {
        trigger: '.counter',
        start: 'top center',
        once: true
    },
    snap: { textContent: 1 }
});
</script>
```

---

## 9. Anchors/Table of Contents

```html
<nav id="toc">
    <ul>
        <li><a href="#section1">Sección 1</a></li>
        <li><a href="#section2">Sección 2</a></li>
    </ul>
</nav>

<section id="section1">
    <h2>Sección 1</h2>
    ...
</section>

<section id="section2">
    <h2>Sección 2</h2>
    ...
</section>

<style>
html {
    scroll-behavior: smooth;
}

#section1, #section2 {
    scroll-margin-top: 80px;  /* Offset para navbar fija */
}
</style>
```

---

## 10. Galería con Lightbox

### Con GLightbox

```html
<a href="assets/img/1.jpg" class="glightbox">
    <img src="assets/img/1-thumb.jpg">
</a>

<script src="https://cdn.jsdelivr.net/gh/mcstudios/glightbox/dist/glightbox.min.js"></script>
<script>
const lightbox = GLightbox({
    selector: '.glightbox',
    preloadImages: false
});
</script>
```

---

## 11. Performance Monitoring

```javascript
// Core Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);

// Performance API
window.addEventListener('load', () => {
    const perf = performance.timing;
    const pageLoadTime = perf.loadEventEnd - perf.navigationStart;
    console.log('Page Load Time:', pageLoadTime, 'ms');
});
```

---

## 12. Service Worker (Progressive Web App)

**archivo: `service-worker.js`**

```javascript
const CACHE_NAME = 'nexora-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/assets/css/styles.css',
    '/assets/js/main.js'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => 
            response || fetch(event.request)
        )
    );
});
```

**En HTML:**

```html
<script>
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js');
}
</script>
```

---

## 13. Chat Bot/Chatbot

### Con Drift o Intercom

```html
<!-- Drift -->
<script>
  "use strict";
  window.drift = window.drift || {};
  window.drift.SNIPPET_VERSION = '0.3.1';
  (function() {
    var t = window.drift.SNIPPET_VERSION;
    var e = document.createElement('iframe');
    e.src='https://widget.drift.com/widget/59a3fae2.js';
    e.style.cssText = 'width: 100%; height: 100%;';
    document.body.appendChild(e);
  })();
</script>
```

---

## 14. Cookie Consent

### Cookiebot

```html
<script id="Cookiebot" src="https://consent.cookiebot.com/uc.js" 
        data-cbid="YOUR_ID" type="text/javascript" async></script>
```

---

## 15. Analytics Avanzado

### Google Analytics Events

```javascript
// Evento de botón
gtag('event', 'cta_click', {
    'button_name': 'Agendar llamada'
});

// Evento de scroll
gtag('event', 'scroll_depth', {
    'scroll_percent': 50
});

// Evento de conversión
gtag('event', 'conversion', {
    'value': 29.99,
    'currency': 'MXN'
});
```

---

## Dependencies para Agregar (package.json)

Si usas Node/npm:

```json
{
    "dependencies": {
        "gsap": "^3.12.2",
        "swiper": "^10.0.0",
        "nodemailer": "^6.9.3",
        "express": "^4.18.2",
        "cors": "^2.8.5",
        "dotenv": "^16.0.3"
    }
}
```

---

## Best Practices para Extensiones

1. **No agrues demasiado** — Mantén el sitio rápido
2. **Test en móvil** — Las extensiones deben funcionar en todos dispositivos
3. **Versioning** — Controla cambios en git
4. **Documentation** — Documenta cualquier extensión nueva
5. **Performance** — Usa lazy loading para scripts externos
6. **Fallbacks** — Prepara alternativas si un servicio falla

---

**Última actualización:** Abril 17, 2026

¿Necesitas agregar otra extensión? Contacta: hola@nexora.studio
