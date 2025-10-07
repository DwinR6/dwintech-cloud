# DwinTech Cloud - Sitio Web Oficial

🚀 **Sitio web profesional para DwinTech Cloud** - Desarrollado por Edwin Ramos, especialista en desarrollo de software y firmado electrónico DTE en El Salvador.

## 📋 Descripción del Proyecto

Este es el sitio web oficial de DwinTech Cloud, una empresa de desarrollo de software especializada en:
- Desarrollo web y aplicaciones móviles
- Sistemas empresariales (ERP/CRM)
- **Firmador Electrónico DTE** (certificado por Hacienda SV)
- APIs e integraciones
- Consultoría en arquitectura de software

## 🎯 Características Principales

### ✨ Diseño y UX
- **Responsive Design**: Optimizado para móvil, tablet y desktop
- **Animaciones suaves**: Scroll animations y micro-interacciones
- **Glassmorphism**: Efectos visuales modernos
- **Tipografía profesional**: Inter font family
- **Paleta de colores consistente**: Azul profesional (#1E40AF), Verde tecnológico (#10B981)

### 🚀 Performance
- **Lighthouse Score > 90**: Optimizado para rendimiento
- **Lazy Loading**: Carga diferida de imágenes
- **CSS y JS minificados**: Tamaño optimizado
- **Critical CSS**: Estilos críticos inline
- **Preload resources**: Carga optimizada de fuentes

### 📱 Funcionalidades
- **Formulario de contacto funcional**: Con validación en tiempo real
- **Integración WhatsApp**: Botón flotante y enlaces directos
- **Verificación de estado del Firmador DTE**: Monitoreo en tiempo real
- **Modal de proyectos**: Vista detallada de portafolio
- **Smooth scroll navigation**: Navegación fluida entre secciones

### 🔧 Tecnologías Utilizadas
- **HTML5 semántico**: Estructura accesible y SEO-friendly
- **CSS3 moderno**: Variables CSS, Flexbox, Grid
- **JavaScript Vanilla ES6+**: Sin dependencias pesadas
- **Lucide Icons**: Iconografía moderna y optimizada
- **FormSubmit/Formspree**: Manejo de formularios sin backend

## 📁 Estructura del Proyecto

```
dwintech-cloud/
├── src/                     # Código fuente del sitio web
│   ├── index.html          # Página principal
│   ├── css/                # Estilos CSS
│   │   ├── style.css       # Estilos principales
│   │   └── responsive.css  # Estilos responsivos
│   ├── js/                 # Scripts JavaScript
│   │   ├── main.js         # Funcionalidad principal
│   │   └── form-handler.js # Manejo de formularios
│   └── assets/             # Recursos estáticos
│       ├── projects/       # Imágenes de proyectos
│       └── tech/          # Iconos de tecnologías
├── docker/                 # Configuración de Docker
│   ├── docker-compose.yml # Orquestación de servicios
│   ├── Dockerfile         # Imagen Docker
│   └── nginx/             # Configuración de Nginx
│       └── nginx.conf     # Configuración del servidor
├── deployment/            # Scripts y archivos de despliegue
│   ├── deploy.sh         # Script de despliegue automatizado
│   ├── DEPLOY.md         # Guía completa de despliegue
│   └── vps-nginx.conf    # Configuración de Nginx para VPS
└── README.md             # Este archivo
```

## 🎨 Secciones del Sitio

### 1. **Hero Section**
- Título principal con gradiente
- Call-to-actions prominentes
- Estadísticas del negocio
- Ilustración animada

### 2. **Servicios Profesionales**
- Grid de 6 servicios principales
- Firmador DTE destacado con badge
- Hover effects y animaciones

### 3. **Firmador Electrónico DTE**
- Sección especial con fondo degradado
- Verificación de estado en tiempo real
- Lista de características principales
- CTAs para demo y documentación

### 4. **Portafolio de Proyectos**
- Grid responsivo de proyectos
- Modal con detalles expandidos
- Tecnologías utilizadas
- Screenshots optimizados

### 5. **Stack Tecnológico**
- Categorías organizadas (Frontend, Backend, DB, DevOps)
- Logos de tecnologías con hover effects
- Grid adaptativo

### 6. **Sobre Edwin Ramos**
- Foto profesional
- Biografía completa
- Estadísticas del negocio
- Enlaces a redes sociales

### 7. **Proceso de Trabajo**
- Timeline horizontal
- 5 pasos claramente definidos
- Iconografía descriptiva

### 8. **Formulario de Contacto**
- Validación en tiempo real
- Protección anti-spam (honeypot)
- Múltiples servicios de envío
- Feedback visual completo

## ⚙️ Configuración y Personalización

### 🔧 Variables CSS Principales
```css
:root {
    --primary-color: #1E40AF;
    --secondary-color: #10B981;
    --accent-color: #F59E0B;
    --font-family: 'Inter', sans-serif;
    /* ... más variables */
}
```

### 📞 Configuración de Contacto
Editar en `src/js/main.js`:
```javascript
const CONFIG = {
    whatsappNumber: '+50370000000', // Actualizar número
    emailTo: 'contacto@dwintech.cloud',
    // ... más configuraciones
};
```

### 📧 Configuración del Formulario
Editar en `src/js/form-handler.js`:
```javascript
const FORM_CONFIG = {
    emailServiceURL: 'https://formsubmit.co/contacto@dwintech.cloud',
    // ... más configuraciones
};
```

## 🚀 Instalación y Despliegue

### Opción 1: Despliegue Directo
1. Subir archivos del directorio `src/` al servidor web
2. Configurar dominio hacia la carpeta raíz
3. Asegurar HTTPS habilitado

### Opción 2: Con Docker
```bash
# Ir al directorio docker
cd docker

# Construir imagen
docker-compose build

# Ejecutar contenedor
docker-compose up -d
```

### Opción 3: Script Automatizado
```bash
# Ejecutar script de despliegue
cd deployment
./deploy.sh
```

## 🔧 Personalización

### Cambiar Información Personal
1. **Logo**: Reemplazar `src/assets/logo.png`
2. **Foto**: Reemplazar `src/assets/edwin-ramos.jpg`
3. **Información de contacto**: Editar variables en `src/js/main.js`
4. **Redes sociales**: Actualizar enlaces en HTML

### Modificar Servicios
Editar las secciones correspondientes en `src/index.html`:
- Cambiar descripciones de servicios
- Actualizar iconografía
- Modificar call-to-actions

### Actualizar Proyectos
1. Agregar screenshots en `src/assets/projects/`
2. Actualizar data en `src/js/main.js` función `getProjectsData()`
3. Modificar grid en HTML si es necesario

### Cambiar Colores y Tipografía
Editar variables CSS en `src/css/style.css`:
```css
:root {
    --primary-color: #TU_COLOR;
    --font-family: 'TU_FUENTE', sans-serif;
}
```

## 📊 SEO y Analytics

### Meta Tags Incluidos
- Title y Description optimizados
- Open Graph para redes sociales
- Schema.org structured data
- Canonical URLs
- Meta viewport para móviles

### Para Agregar Google Analytics
Insertar antes del `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🔒 Seguridad

### Medidas Implementadas
- **Honeypot anti-spam**: Protección básica en formularios
- **Input sanitization**: Limpieza de datos de entrada
- **Rate limiting**: Prevención de envíos masivos
- **HTTPS ready**: Preparado para SSL/TLS

### Recomendaciones Adicionales
- Implementar CSP (Content Security Policy)
- Configurar headers de seguridad en servidor
- Regular backup de archivos
- Monitoreo de logs de acceso

## 🐛 Solución de Problemas

### Formulario No Envía
1. Verificar configuración en `src/js/form-handler.js`
2. Comprobar servicio de email (FormSubmit/Formspree)
3. Revisar console del navegador por errores

### Verificación de Firmador No Funciona
1. Confirmar URL del API en `src/js/main.js`
2. Verificar CORS en el servidor del firmador
3. Comprobar conectividad de red

### Problemas de Performance
1. Optimizar imágenes (WebP, compresión)
2. Minificar CSS y JS
3. Habilitar compresión GZIP en servidor
4. Implementar cache headers

## 📱 Compatibilidad

### Navegadores Soportados
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Dispositivos Testados
- ✅ iPhone (iOS 14+)
- ✅ Android (8.0+)
- ✅ Tablets iPad/Android
- ✅ Desktop (1920x1080+)

## 🤝 Contribución

Para contribuir al proyecto:
1. Fork del repositorio
2. Crear branch para feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit cambios (`git commit -m 'Agregar nueva característica'`)
4. Push al branch (`git push origin feature/nueva-caracteristica`)
5. Crear Pull Request

## 📞 Soporte

Para soporte técnico o consultas:
- **Email**: contacto@dwintech.cloud
- **WhatsApp**: +503 7000-0000
- **LinkedIn**: /in/edwin-ramos-dwintech

## 📄 Licencia

© 2024 DwinTech Cloud. Todos los derechos reservados.

---

**Desarrollado con ❤️ por Edwin Ramos** - Especialista en desarrollo de software y soluciones empresariales en El Salvador.
