# 🤝 Guía para Contribuidores

¡Gracias por tu interés en contribuir a Nexora!

## Cómo Contribuir

### 1. Fork & Clone

```bash
# Fork el repositorio en GitHub
# Luego clona tu fork
git clone https://github.com/tu-usuario/nexora.git
cd nexora
```

### 2. Crear una rama

```bash
# Usa nombres descriptivos
git checkout -b feature/nueva-seccion
git checkout -b fix/bug-en-mobile
git checkout -b docs/mejorar-readme
```

### 3. Hacer cambios

- Edita archivos
- Testea en navegador y móvil
- Asegúrate de no romper nada

### 4. Commit con mensajes claros

```bash
# Format: tipo(scope): descripción
git commit -m "feat(hero): agregar nueva llamada a la acción"
git commit -m "fix(navbar): corregir menu en mobile"
git commit -m "docs(readme): actualizar instrucciones"
git commit -m "style(css): refactorizar variables de color"
```

### 5. Push & Pull Request

```bash
git push origin feature/nueva-seccion
```

Luego abre un PR en GitHub con descripción clara de los cambios.

## Tipos de Contribución

### 📝 Documentación

- Mejorar README.md
- Agregar guías en `/docs`
- Actualizar comentarios en código

### 🎨 Diseño

- Nuevas secciones/componentes
- Mejoras visuales
- Animaciones adicionales

### 🐛 Bugs

- Reportar problemas
- Proponer fixes
- Testear en diferentes navegadores

### 📱 Responsive

- Mejorar mobile
- Tablet optimizations
- Performance

## Estándares

### HTML

```html
<!-- Usa semantic HTML -->
<section id="servicios">
    <h2>Servicios</h2>
    <div class="services-grid">
        <!-- Content -->
    </div>
</section>

<!-- Nombres descriptivos -->
<div class="service-card">  ✅
<div class="sc">             ❌
```

### CSS

```css
/* Usa variables CSS */
background: var(--brand);  ✅
background: #FF4D1F;       ❌

/* BEM naming */
.button { }
.button__text { }
.button--primary { }

/* Organiza por secciones */
/* ==================== NAVBAR ==================== */
/* ==================== HERO ==================== */
```

### JavaScript

```javascript
// Use const/let, no var
const element = document.querySelector('.element');  ✅
var element = document.querySelector('.element');    ❌

// Nombres descriptivos
const handleMenuToggle = () => { };  ✅
const toggle = () => { };            ❌

// Comenta código complejo
gsap.to('.element', { /* ... */ });
```

## Checklist Antes de PR

- [ ] Código funciona en Chrome, Firefox, Safari
- [ ] Responsive en mobile (375px, 768px, 1024px)
- [ ] No rompe estilos/funcionamiento existente
- [ ] Mensaje de commit claro
- [ ] Documentación actualizada si es necesario
- [ ] No hay console errors/warnings

## Preguntas?

- Abre una Issue para discutir
- Contacta: hola@nexora.studio
- WhatsApp: +52 735 243 4405

¡Gracias por contribuir! 🙌
