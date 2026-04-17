# 🚀 Guía de Deployment

## Opciones de Deployment

### 1️⃣ Vercel (Recomendado - Gratis)

**Ventajas:**
- Gratis para proyectos estáticos
- Deploy automático desde GitHub
- Custom domain
- SSL incluido

**Pasos:**

```bash
# 1. Instala Vercel CLI
npm i -g vercel

# 2. En la carpeta del proyecto
vercel

# 3. Sigue las instrucciones en el terminal
```

O directamente desde GitHub:
1. Haz push a tu repo
2. Ve a [vercel.com](https://vercel.com)
3. "Add New Project" → Selecciona tu repo
4. Haz deploy

**URL resultante:** `https://nexora.vercel.app`

---

### 2️⃣ Netlify (Alternativa - Gratis)

**Ventajas:**
- Interfaz intuitiva
- Deploy por drag & drop
- Forms gratuitos
- Previsualización en GitHub

**Pasos:**

```bash
# Opción 1: Deploy por GitHub
1. Conecta tu repo en netlify.com
2. Selecciona rama main
3. Set build command: (dejar en blanco para archivos estáticos)
4. Publish directory: . (raíz)
5. Deploy

# Opción 2: Deploy por ZIP
1. Comprime la carpeta
2. Arrastra a netlify.com
```

**URL resultante:** `https://nexora.netlify.app`

---

### 3️⃣ GitHub Pages (Gratis)

**Ventajas:**
- Integración nativa con GitHub
- Gratis
- Subdominio de GitHub

**Pasos:**

1. En tu repositorio → Settings
2. Scroll a "GitHub Pages"
3. Source: "Deploy from a branch"
4. Branch: `main`, Folder: `/ (root)`
5. Save

**URL resultante:** `https://usuario.github.io/nexora`

---

### 4️⃣ Servidor Propio (VPS/Hosting)

**Para cPanel/Hosting compartido:**

```bash
# 1. Conecta por SFTP
sftp usuario@tudominio.com

# 2. Sube toda la carpeta
put -r ./* public_html/

# 3. Accede a tu dominio
https://tudominio.com
```

**Para Nginx:**

```bash
# 1. Conecta por SSH
ssh usuario@tuservidor.com

# 2. Sube archivos
scp -r ./* usuario@servidor:/var/www/nexora/

# 3. Configura Nginx
sudo nano /etc/nginx/sites-available/nexora
```

**Configuración Nginx:**

```nginx
server {
    listen 80;
    server_name tudominio.com www.tudominio.com;
    root /var/www/nexora;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Habilitar GZIP
    gzip on;
    gzip_types text/plain text/css text/javascript 
               application/json application/javascript;
}
```

---

### 5️⃣ AWS S3 + CloudFront

**Para hosting de alto rendimiento:**

```bash
# 1. Crear bucket S3
aws s3 mb s3://nexora-prod

# 2. Subir archivos
aws s3 sync . s3://nexora-prod --exclude ".git/*" --exclude "node_modules/*"

# 3. Habilitar sitio estático
aws s3 website s3://nexora-prod --index-document index.html

# 4. Cloudfront para CDN (en AWS Console)
```

---

## Configuración por Dominio

### Cambiar dominio en todas partes

Busca y reemplaza:

```
- Meta tags (og:url)
- Enlaces internos (si están hardcodeados)
- Scripts de analytics
- Cookies policy
```

### Configurar SSL/HTTPS

- **Vercel:** Automático
- **Netlify:** Automático
- **GitHub Pages:** Automático
- **Servidor propio:** Let's Encrypt (Certbot)

```bash
# Con Certbot (Nginx)
sudo certbot --nginx -d tudominio.com
```

---

## Configuración de Analytics

### Google Analytics

1. Ve a [analytics.google.com](https://analytics.google.com)
2. Crea propiedad nueva
3. Copia el ID (G-XXXXXXXXXX)
4. Agrega a `<head>` en HTML:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Facebook Pixel

1. Ve a [business.facebook.com](https://business.facebook.com)
2. Events Manager → Pixel
3. Copia el Pixel ID
4. Agrega antes de `</head>`:

```html
<script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  // ... (código generado por Facebook)
}
</script>
```

---

## Optimizaciones Pre-Deploy

### Checklist

```
✅ Cambiar WhatsApp por el tuyo (527352434405)
✅ Cambiar email (hola@nexora.studio)
✅ Cambiar teléfono
✅ Cambiar ubicación
✅ Actualizar meta tags (og:title, description)
✅ Cambiar colores si es necesario
✅ Verificar todos los links internos
✅ Testear en móvil
✅ Testear en diferentes navegadores
✅ Minificar CSS/JS (opcional)
✅ Optimizar imágenes
```

### Minificación (Opcional)

```bash
# CSS
npm i -g csso-cli
csso assets/css/styles.css -o assets/css/styles.min.css

# JavaScript
npm i -g uglify-js
uglifyjs assets/js/main.js -o assets/js/main.min.js
```

---

## Monitoreo Post-Deploy

### Herramientas recomendadas

- **Uptime:** Pingdom, StatusCake
- **Performance:** Google PageSpeed, Lighthouse
- **SEO:** Google Search Console, Google Analytics
- **Seguridad:** SSL Labs, Security Headers

### Google Search Console

1. Ve a [search.google.com/search-console](https://search.google.com/search-console)
2. Agrega propiedad (tu dominio)
3. Verifica propiedad
4. Envía sitemap XML (si tienes)

---

## Troubleshooting

### Error 404 en rutas

**Problema:** Links internos no funcionan en subdominio

**Solución:**
```html
<!-- Usa rutas relativas -->
<a href="servicios.html">
<!-- NO hagas -->
<a href="/servicios.html">
```

### CSS/JS no carga

**Problema:** Rutas incorrectas en producción

**Verificar:** Links en HTML apunten a `assets/css/styles.css`

### Imágenes rota

**Solución:** Usa rutas relativas
```html
<img src="assets/img/Abstract.png">
```

---

## Última actualización

Abril 17, 2026

Preguntas? Contacta: hola@nexora.studio
