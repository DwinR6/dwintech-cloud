// ===== CONFIGURACIÓN GLOBAL =====
const CONFIG = {
    whatsappNumber: '+50370000000', // Actualizar con el número real
    emailTo: 'contacto@dwintech.cloud',
    firmadorApiUrl: 'https://firmador.dwintech.cloud/firmardocumento/status',
    siteUrl: 'https://dwintech.cloud',

    // Mensajes predefinidos para WhatsApp
    whatsappMessages: {
        general: 'Hola! Vengo desde dwintech.cloud y me interesa conocer más sobre sus servicios.',
        dte: 'Hola! Me interesa el servicio de Firmador Electrónico DTE. ¿Podrían darme más información?',
        development: 'Hola! Necesito desarrollar un proyecto de software. ¿Podemos conversar?',
        consultation: 'Hola! Me interesa una consulta sobre arquitectura de software.',
        contact: 'Hola! Tengo algunas preguntas sobre sus servicios.'
    }
};

// ===== UTILIDADES =====
const Utils = {
    // Debounce para optimizar eventos
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle para scroll events
    throttle(func, limit) {
        let inThrottle;
        return function () {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    },

    // Smooth scroll mejorado
    smoothScrollTo(target, duration = 1000) {
        const targetElement = typeof target === 'string' ? document.querySelector(target) : target;
        if (!targetElement) return;

        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        function easeInOutQuad(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }

        requestAnimationFrame(animation);
    },

    // Formatear número de WhatsApp
    formatWhatsAppNumber(number) {
        return number.replace(/\D/g, '');
    },

    // Crear URL de WhatsApp
    createWhatsAppUrl(message = CONFIG.whatsappMessages.general) {
        const number = this.formatWhatsAppNumber(CONFIG.whatsappNumber);
        const encodedMessage = encodeURIComponent(message);
        return `https://wa.me/${number}?text=${encodedMessage}`;
    },

    // Validar email
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    // Mostrar notificación
    showNotification(message, type = 'info', duration = 5000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                    <i data-lucide="x"></i>
                </button>
            </div>
        `;

        // Estilos inline para la notificación
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.75rem;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            max-width: 350px;
            animation: slideInRight 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Inicializar iconos de Lucide para la notificación
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        // Auto-remover después del tiempo especificado
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 300);
            }
        }, duration);
    }
};

// ===== NAVEGACIÓN =====
class Navigation {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navToggle = document.getElementById('nav-toggle');
        this.navMenu = document.getElementById('nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');

        this.init();
    }

    init() {
        this.setupScrollEffect();
        this.setupMobileMenu();
        this.setupSmoothScroll();
        this.setupActiveLink();
    }

    setupScrollEffect() {
        const handleScroll = Utils.throttle(() => {
            if (window.scrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        }, 100);

        window.addEventListener('scroll', handleScroll);
    }

    setupMobileMenu() {
        this.navToggle?.addEventListener('click', () => {
            this.navToggle.classList.toggle('active');
            this.navMenu.classList.toggle('active');

            // Prevenir scroll del body cuando el menú está abierto
            document.body.style.overflow = this.navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Cerrar menú al hacer click en un link
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navToggle?.classList.remove('active');
                this.navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Cerrar menú al hacer click fuera
        document.addEventListener('click', (e) => {
            if (!this.navbar.contains(e.target)) {
                this.navToggle?.classList.remove('active');
                this.navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    setupSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    Utils.smoothScrollTo(href);
                }
            });
        });
    }

    setupActiveLink() {
        const sections = document.querySelectorAll('section[id]');

        const handleScroll = Utils.throttle(() => {
            let currentSection = '';

            sections.forEach(section => {
                const sectionTop = section.getBoundingClientRect().top;
                const sectionHeight = section.offsetHeight;

                if (sectionTop <= 100 && sectionTop + sectionHeight > 100) {
                    currentSection = section.getAttribute('id');
                }
            });

            this.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSection}`) {
                    link.classList.add('active');
                }
            });
        }, 100);

        window.addEventListener('scroll', handleScroll);
    }
}

// ===== WHATSAPP INTEGRATION =====
class WhatsAppIntegration {
    constructor() {
        this.init();
    }

    init() {
        this.setupWhatsAppButtons();
        this.setupFloatingButton();
    }

    setupWhatsAppButtons() {
        // WhatsApp buttons en navbar
        const whatsappNavBtn = document.getElementById('whatsapp-nav');
        if (whatsappNavBtn) {
            whatsappNavBtn.addEventListener('click', (e) => {
                e.preventDefault();
                window.open(Utils.createWhatsAppUrl(CONFIG.whatsappMessages.general), '_blank');
            });
        }

        // WhatsApp buttons en contacto
        const whatsappContactBtn = document.getElementById('whatsapp-contact');
        const whatsappCallBtn = document.getElementById('whatsapp-call');
        const footerWhatsapp = document.getElementById('footer-whatsapp');

        [whatsappContactBtn, whatsappCallBtn, footerWhatsapp].forEach(btn => {
            if (btn) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    window.open(Utils.createWhatsAppUrl(CONFIG.whatsappMessages.contact), '_blank');
                });
            }
        });
    }

    setupFloatingButton() {
        const floatingBtn = document.getElementById('whatsapp-float-link');
        if (floatingBtn) {
            floatingBtn.addEventListener('click', (e) => {
                e.preventDefault();
                window.open(Utils.createWhatsAppUrl(CONFIG.whatsappMessages.general), '_blank');
            });
        }
    }
}

// ===== VERIFICACIÓN DEL ESTADO DEL FIRMADOR =====
class FirmadorStatusChecker {
    constructor() {
        this.statusElement = document.getElementById('service-status');
        this.checkInterval = null;
        this.init();
    }

    init() {
        this.checkStatus();
        // Verificar cada 5 minutos
        this.checkInterval = setInterval(() => {
            this.checkStatus();
        }, 300000);
    }

    async checkStatus() {
        try {
            const response = await fetch(CONFIG.firmadorApiUrl, {
                method: 'GET',
                timeout: 10000
            });

            if (response.ok) {
                this.updateStatus(true, 'Servicio Activo');
            } else {
                this.updateStatus(false, 'Servicio No Disponible');
            }
        } catch (error) {
            console.warn('No se pudo verificar el estado del firmador:', error);
            this.updateStatus(null, 'Estado Desconocido');
        }
    }

    updateStatus(isOnline, text) {
        if (!this.statusElement) return;

        const indicator = this.statusElement.querySelector('.status-indicator');
        const statusText = this.statusElement.querySelector('.status-text');

        if (indicator && statusText) {
            if (isOnline === true) {
                indicator.textContent = '🟢';
                statusText.textContent = text;
                this.statusElement.style.background = 'rgba(16, 185, 129, 0.1)';
            } else if (isOnline === false) {
                indicator.textContent = '🔴';
                statusText.textContent = text;
                this.statusElement.style.background = 'rgba(239, 68, 68, 0.1)';
            } else {
                indicator.textContent = '🟡';
                statusText.textContent = text;
                this.statusElement.style.background = 'rgba(245, 158, 11, 0.1)';
            }
        }
    }

    destroy() {
        if (this.checkInterval) {
            clearInterval(this.checkInterval);
        }
    }
}

// ===== MODAL DE PROYECTOS =====
class ProjectModal {
    constructor() {
        this.modal = document.getElementById('project-modal');
        this.modalTitle = document.getElementById('modal-title');
        this.modalBody = document.getElementById('modal-body');
        this.projects = this.getProjectsData();
        this.init();
    }

    init() {
        // Cerrar modal con escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal?.classList.contains('active')) {
                this.close();
            }
        });
    }

    getProjectsData() {
        return {
            project1: {
                title: 'Sistema de Facturación Electrónica',
                description: 'Plataforma completa para la generación y gestión de facturas electrónicas integrada con el sistema de Hacienda de El Salvador.',
                details: [
                    'Interfaz intuitiva para crear facturas',
                    'Integración directa con API de Hacienda',
                    'Gestión de clientes y productos',
                    'Reportes financieros automáticos',
                    'Backup automático en la nube'
                ],
                tech: ['React', 'Node.js', 'PostgreSQL', 'API Hacienda'],
                features: [
                    'Generación automática de DTEs',
                    'Validación en tiempo real',
                    'Dashboard de métricas',
                    'Exportación a PDF/Excel',
                    'Notificaciones automáticas'
                ]
            },
            project2: {
                title: 'ERP para PYME Salvadoreña',
                description: 'Sistema empresarial integral desarrollado específicamente para una empresa salvadoreña del sector retail.',
                details: [
                    'Módulo de inventarios con códigos de barras',
                    'Sistema de ventas POS',
                    'Gestión de compras y proveedores',
                    'Reportería financiera completa',
                    'Control de usuarios y permisos'
                ],
                tech: ['Vue.js', 'Laravel', 'MySQL', 'Docker'],
                features: [
                    'Inventario en tiempo real',
                    'Alertas de stock mínimo',
                    'Facturación integrada',
                    'Análisis de ventas',
                    'Backup automático'
                ]
            },
            project3: {
                title: 'Dashboard de Analytics en Tiempo Real',
                description: 'Plataforma de visualización de datos empresariales con métricas en tiempo real y reportes automatizados.',
                details: [
                    'Gráficos interactivos con Chart.js',
                    'Actualización de datos en tiempo real',
                    'KPIs personalizables por usuario',
                    'Exportación automática de reportes',
                    'Integración con múltiples fuentes'
                ],
                tech: ['Angular', 'Spring Boot', 'MongoDB', 'WebSocket'],
                features: [
                    'Dashboards personalizables',
                    'Alertas inteligentes',
                    'Reportes programados',
                    'API REST completa',
                    'Responsive design'
                ]
            },
            project4: {
                title: 'Integración con API de Hacienda',
                description: 'Middleware desarrollado para facilitar la comunicación entre sistemas empresariales y los servicios del Ministerio de Hacienda.',
                details: [
                    'Abstracción de APIs complejas de Hacienda',
                    'Manejo automático de tokens y autenticación',
                    'Queue system para peticiones masivas',
                    'Logging detallado para auditorías',
                    'Retry automático en caso de fallos'
                ],
                tech: ['Node.js', 'Express', 'Redis', 'SOAP/REST'],
                features: [
                    'Rate limiting inteligente',
                    'Cache de respuestas',
                    'Monitoreo de salud',
                    'Documentación automática',
                    'Testing automatizado'
                ]
            }
        };
    }

    open(projectId) {
        const project = this.projects[projectId];
        if (!project || !this.modal) return;

        this.modalTitle.textContent = project.title;
        this.modalBody.innerHTML = `
            <div class="project-modal-content">
                <p class="project-description">${project.description}</p>
                
                <div class="project-section">
                    <h4>Características Principales</h4>
                    <ul class="project-list">
                        ${project.details.map(detail => `<li>${detail}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="project-section">
                    <h4>Funcionalidades Destacadas</h4>
                    <ul class="project-list">
                        ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="project-section">
                    <h4>Tecnologías Utilizadas</h4>
                    <div class="project-tech">
                        ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </div>
                
                <div class="project-actions">
                    <a href="#contacto" class="btn btn-primary" onclick="closeProjectModal()">
                        <i data-lucide="message-circle"></i>
                        Contactar para Proyecto Similar
                    </a>
                </div>
            </div>
        `;

        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Reinicializar iconos de Lucide
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    close() {
        if (this.modal) {
            this.modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
}

// ===== BACK TO TOP =====
class BackToTop {
    constructor() {
        this.button = document.getElementById('back-to-top');
        this.init();
    }

    init() {
        if (!this.button) return;

        const handleScroll = Utils.throttle(() => {
            if (window.scrollY > 300) {
                this.button.classList.add('visible');
            } else {
                this.button.classList.remove('visible');
            }
        }, 100);

        window.addEventListener('scroll', handleScroll);

        this.button.addEventListener('click', () => {
            Utils.smoothScrollTo(document.body);
        });
    }
}

// ===== INTERSECTION OBSERVER PARA ANIMACIONES =====
class AnimationObserver {
    constructor() {
        this.init();
    }

    init() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observar elementos con animaciones
        document.querySelectorAll('[data-aos]').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
}

// ===== LAZY LOADING DE IMÁGENES =====
class LazyImageLoader {
    constructor() {
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.add('loaded');
                            imageObserver.unobserve(img);
                        }
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        } else {
            // Fallback para navegadores sin soporte
            document.querySelectorAll('img[data-src]').forEach(img => {
                img.src = img.dataset.src;
            });
        }
    }
}

// ===== PERFORMANCE MONITORING =====
class PerformanceMonitor {
    constructor() {
        this.init();
    }

    init() {
        // Medir tiempo de carga
        window.addEventListener('load', () => {
            const loadTime = performance.now();
            console.log(`Página cargada en ${Math.round(loadTime)}ms`);

            // Reportar Core Web Vitals si están disponibles
            if ('web-vitals' in window) {
                // Se puede integrar con web-vitals library en el futuro
            }
        });

        // Detectar navegador lento
        if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
            console.log('Dispositivo con recursos limitados detectado');
            // Reducir animaciones o efectos
            document.documentElement.style.setProperty('--transition-normal', '0.1s');
        }
    }
}

// ===== FUNCIONES GLOBALES =====
window.openProjectModal = function (projectId) {
    if (window.projectModal) {
        window.projectModal.open(projectId);
    }
};

window.closeProjectModal = function () {
    if (window.projectModal) {
        window.projectModal.close();
    }
};

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function () {
    console.log('🚀 DwinTech Cloud - Iniciando aplicación...');

    try {
        // Inicializar componentes principales
        new Navigation();
        new WhatsAppIntegration();
        new BackToTop();
        new AnimationObserver();
        new LazyImageLoader();
        new PerformanceMonitor();

        // Componentes opcionales (solo si existen los elementos)
        if (document.getElementById('service-status')) {
            new FirmadorStatusChecker();
        }

        if (document.getElementById('project-modal')) {
            window.projectModal = new ProjectModal();
        }

        // Inicializar iconos de Lucide
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        console.log('✅ Aplicación iniciada correctamente');

    } catch (error) {
        console.error('❌ Error al inicializar la aplicación:', error);
        Utils.showNotification('Error al cargar algunos componentes de la página', 'error');
    }
});

// ===== MANEJO DE ERRORES GLOBALES =====
window.addEventListener('error', function (e) {
    console.error('Error de JavaScript:', e.error);
    // En producción, aquí se podría enviar el error a un servicio de logging
});

window.addEventListener('unhandledrejection', function (e) {
    console.error('Promise rechazada:', e.reason);
    // En producción, aquí se podría enviar el error a un servicio de logging
});

// ===== EXPORT PARA TESTING =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        Utils,
        Navigation,
        WhatsAppIntegration,
        FirmadorStatusChecker,
        CONFIG
    };
}