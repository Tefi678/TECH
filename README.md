# 🍵 La Hacienda del Té Huayllani - Website

Sitio web clásico y elegante para cafetería/casa de té, desarrollado en **HTML, CSS y JavaScript puro**.

## 📋 Características

✅ **Sidebar vertical elegante** con animaciones de entrada  
✅ **Diseño zig-zag** para productos destacados  
✅ **Badges numerados** con rotación animada  
✅ **Marcos de esquina** que aparecen en hover  
✅ **Líneas decorativas** con crecimiento animado  
✅ **Galería tipo Masonry** con lightbox  
✅ **Menú con búsqueda y filtros** dinámicos  
✅ **Responsive completo** (Desktop + Mobile)  
✅ **Animaciones CSS** suaves y elegantes  
✅ **Sin frameworks** - HTML/CSS/JS vanilla  

## 🎨 Paleta de Colores

| Color | Código Hex | Uso |
|-------|-----------|-----|
| Marfil | `#FFFEF7` | Fondo general |
| Verde oscuro | `#2D5F3F` | Detalles secundarios |
| Guindo/Bordo | `#5C1F28` | Color principal |
| Bordo claro | `#7A2E3A` | Hover states |
| Beige | `#F5F0E8` | Fondos sutiles |
| Marrón | `#2C1810` | Texto principal |

## 📁 Estructura de Archivos

```
/
├── index.html          # Página principal (Home)
├── menu.html           # Página de menú
├── gallery.html        # Página de galería
├── styles.css          # Estilos principales
├── menu.css            # Estilos específicos del menú
├── gallery.css         # Estilos específicos de la galería
├── script.js           # JavaScript principal
├── menu.js             # JavaScript del menú (filtros, búsqueda)
├── gallery.js          # JavaScript de la galería (filtros, lightbox)
└── README.md           # Este archivo
```

## 🚀 Cómo Usar

### Opción 1: Abrir directamente
1. Descarga todos los archivos en una carpeta
2. Abre `index.html` en tu navegador
3. ¡Listo! El sitio funciona sin servidor

### Opción 2: Con servidor local (recomendado)
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (npx)
npx serve

# Con PHP
php -S localhost:8000
```

Luego abre: `http://localhost:8000`

## 📄 Páginas

### 1. **Home (index.html)**
- Hero section con imagen de fondo
- Sección "Quiénes Somos"
- Diferencial (3 características)
- **Productos Destacados** en diseño zig-zag con:
  - Badges numerados animados
  - Imágenes con hover scale
  - Marcos de esquina decorativos
  - Líneas crecientes
  - Tags de características
  - Citas decorativas
- Ubicación con mapa de Google Maps
- Contacto y redes sociales

### 2. **Menú (menu.html)**
- Barra de búsqueda en tiempo real
- Filtros por categoría (Todos, Bebidas, Comida, Té)
- Grid responsivo de productos
- Cards con imagen, precio, nombre y descripción

### 3. **Galería (gallery.html)**
- Filtros por categoría (Todo, Ambiente, Eventos, Comida)
- Layout tipo Masonry (columnas CSS)
- Lightbox modal para ver imágenes en grande
- Overlay con información en hover

## 🎭 Animaciones CSS

### Principales animaciones:
- **fadeInUp**: Entrada de elementos desde abajo
- **slideInLeft**: Entrada del sidebar desde la izquierda
- **fadeInRight**: Entrada de items de navegación
- **spinIn**: Rotación de badges numéricos
- **growLine**: Crecimiento de líneas decorativas
- **popIn**: Aparición de tags
- **scaleIn**: Escala de elementos
- **bounce**: Rebote del scroll indicator

## 📱 Responsive

### Breakpoints:
- **Desktop**: > 1024px (sidebar fijo)
- **Tablet**: 641px - 1024px (header móvil)
- **Mobile**: ≤ 640px (layout adaptado)

### Características responsive:
- Sidebar se convierte en header móvil con menú hamburguesa
- Grid de productos: 3 columnas → 2 columnas → 1 columna
- Galería Masonry: 3 columnas → 2 columnas → 1 columna
- Tipografía fluida con `clamp()`

## 🔧 Personalización

### Cambiar colores:
Edita las variables CSS en `styles.css`:
```css
:root {
    --color-marfil: #FFFEF7;
    --color-verde: #2D5F3F;
    --color-guindo: #5C1F28;
    --color-bordo: #7A2E3A;
    /* ... */
}
```

### Cambiar fuentes:
Edita el import en cada HTML:
```html
<link href="https://fonts.googleapis.com/css2?family=..." rel="stylesheet">
```

### Agregar productos al menú:
Edita el array en `menu.js`:
```javascript
const menuItems = [
    {
        id: 1,
        name: "Nuevo Producto",
        description: "Descripción...",
        price: "Bs. 15",
        category: "Bebidas",
        image: "url-de-imagen"
    },
    // ...
];
```

### Agregar imágenes a la galería:
Edita el array en `gallery.js`:
```javascript
const galleryImages = [
    {
        id: 1,
        url: "url-de-imagen",
        category: "Ambiente",
        alt: "Descripción"
    },
    // ...
];
```

## 🖼️ Imágenes

### Reemplazar el logo:
Busca en los archivos HTML:
```html
<img src="https://via.placeholder.com/96" alt="Logo">
```

Reemplaza con tu logo real:
```html
<img src="ruta/a/tu/logo.png" alt="Logo">
```

### Optimizar imágenes:
- Usa formatos modernos (WebP, AVIF)
- Comprime las imágenes antes de subir
- Usa `loading="lazy"` para carga diferida

## 🌐 Redes Sociales

Actualiza los enlaces en `index.html` (sección de contacto):
```html
<a href="https://www.instagram.com/tu-usuario/" ...>
<a href="https://www.facebook.com/tu-pagina/" ...>
<a href="https://www.tiktok.com/@tu-usuario" ...>
<a href="https://wa.me/tu-numero" ...>
```

## 📞 Información de Contacto

Actualiza en `index.html`:
```html
<a href="tel:+591XXXXXXXX">+591 XXXXXXXX</a>
<a href="mailto:tu@email.com">tu@email.com</a>
```

## 🗺️ Google Maps

Reemplaza el iframe en `index.html` con tu ubicación:
1. Ve a Google Maps
2. Busca tu negocio
3. Click en "Compartir" → "Insertar un mapa"
4. Copia el código iframe
5. Reemplaza el existente

## ✨ Características Avanzadas

### Scroll to Top Button
Se muestra automáticamente al hacer scroll > 500px

### Smooth Scroll
Todos los enlaces internos (#) tienen scroll suave

### Lightbox en Galería
Click en cualquier imagen para verla en grande (con ESC para cerrar)

### Intersection Observer
Las secciones aparecen con fade cuando entran en viewport

## 🐛 Solución de Problemas

### Las imágenes no cargan:
- Verifica las URLs de las imágenes
- Asegúrate de tener conexión a internet (si usas URLs externas)
- Usa imágenes locales si es necesario

### El menú móvil no funciona:
- Verifica que `script.js` esté cargado
- Abre la consola del navegador (F12) para ver errores

### Los filtros no funcionan:
- Verifica que `menu.js` o `gallery.js` estén cargados
- Revisa la consola para errores de JavaScript

## 📦 Para Producción

1. **Optimizar imágenes**: Usa herramientas como TinyPNG
2. **Minificar CSS/JS**: Usa herramientas como [CSS Minifier](https://cssminifier.com/)
3. **Habilitar caché**: Configura headers de caché en tu servidor
4. **Usar CDN**: Para fuentes y assets estáticos
5. **HTTPS**: Asegúrate de usar certificado SSL

## 🎯 Compatibilidad

✅ Chrome 90+  
✅ Firefox 88+  
✅ Safari 14+  
✅ Edge 90+  
✅ Opera 76+  

## 📝 Licencia

Proyecto privado para La Hacienda del Té Huayllani

---

**Desarrollado con ❤️ usando HTML, CSS y JavaScript vanilla**

Para soporte o consultas: info@haciendahuayllani.com
