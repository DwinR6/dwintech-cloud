// ===== CONFIGURACIÓN DEL FORMULARIO =====
const FORM_CONFIG = {
    emailServiceURL: 'https://formsubmit.co/contacto@dwintech.cloud', // Alternativa: FormSubmit
    // emailServiceURL: 'https://formspree.io/f/xpzvjzjk', // Alternativa: Formspree
    maxMessageLength: 1000,
    requiredFields: ['name', 'email', 'message'],

    // Validaciones personalizadas
    validations: {
        name: {
            minLength: 2,
            maxLength: 50,
            pattern: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
            message: 'El nombre debe contener solo letras y espacios (2-50 caracteres)'
        },
        email: {
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Por favor ingresa un email válido'
        },
        phone: {
            pattern: /^[\d\s\-\+\(\)]{8,15}$/,
            message: 'El teléfono debe tener entre 8 y 15 dígitos'
        },
        message: {
            minLength: 10,
            maxLength: 1000,
            message: 'El mensaje debe tener entre 10 y 1000 caracteres'
        }
    },

    // Mensajes de respuesta
    messages: {
        success: '¡Mensaje enviado exitosamente! Te contactaré pronto.',
        error: 'Hubo un error al enviar el mensaje. Por favor intenta nuevamente.',
        validationError: 'Por favor corrige los errores en el formulario.',
        networkError: 'Error de conexión. Verifica tu internet e intenta nuevamente.',
        spamDetected: 'Mensaje detectado como spam. Por favor intenta nuevamente.'
    }
};

// ===== CLASE PRINCIPAL DEL FORMULARIO =====
class ContactFormHandler {
    constructor() {
        this.form = document.getElementById('contact-form');
        this.submitBtn = document.getElementById('submit-btn');
        this.messageContainer = document.getElementById('form-message');
        this.isSubmitting = false;

        this.init();
    }

    init() {
        if (!this.form) {
            console.warn('Formulario de contacto no encontrado');
            return;
        }

        this.setupEventListeners();
        this.setupRealTimeValidation();
        this.setupSpamProtection();

        console.log('📧 Formulario de contacto inicializado');
    }

    setupEventListeners() {
        // Submit del formulario
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });

        // Validación en tiempo real
        const inputs = this.form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            // Validar al perder el foco
            input.addEventListener('blur', () => {
                this.validateField(input);
            });

            // Limpiar errores al escribir
            input.addEventListener('input', () => {
                this.clearFieldError(input);
            });
        });

        // Contador de caracteres para el mensaje
        const messageField = this.form.querySelector('#message');
        if (messageField) {
            this.setupCharacterCounter(messageField);
        }
    }

    setupRealTimeValidation() {
        // Validación del email en tiempo real
        const emailField = this.form.querySelector('#email');
        if (emailField) {
            emailField.addEventListener('input', Utils.debounce(() => {
                if (emailField.value.length > 0) {
                    this.validateField(emailField);
                }
            }, 500));
        }
    }

    setupSpamProtection() {
        // Honeypot básico
        const honeypot = this.form.querySelector('input[name="honeypot"]');
        if (honeypot) {
            honeypot.addEventListener('input', () => {
                // Si alguien llena el honeypot, es probable que sea spam
                honeypot.setAttribute('data-spam', 'true');
            });
        }

        // Tiempo mínimo antes de poder enviar (previene bots rápidos)
        this.formLoadTime = Date.now();
    }

    setupCharacterCounter(field) {
        const maxLength = FORM_CONFIG.validations.message.maxLength;
        const counter = document.createElement('div');
        counter.className = 'character-counter';
        counter.style.cssText = `
            text-align: right;
            font-size: 0.875rem;
            color: var(--gray-500);
            margin-top: 0.25rem;
        `;

        field.parentNode.appendChild(counter);

        const updateCounter = () => {
            const remaining = maxLength - field.value.length;
            counter.textContent = `${remaining} caracteres restantes`;

            if (remaining < 50) {
                counter.style.color = 'var(--warning-color)';
            } else if (remaining < 0) {
                counter.style.color = 'var(--error-color)';
            } else {
                counter.style.color = 'var(--gray-500)';
            }
        };

        field.addEventListener('input', updateCounter);
        updateCounter(); // Inicializar contador
    }

    validateField(field) {
        const fieldName = field.name;
        const value = field.value.trim();
        const validation = FORM_CONFIG.validations[fieldName];

        if (!validation) return true;

        // Limpiar errores previos
        this.clearFieldError(field);

        // Validar campo requerido
        if (FORM_CONFIG.requiredFields.includes(fieldName) && !value) {
            this.showFieldError(field, 'Este campo es requerido');
            return false;
        }

        // Si el campo está vacío y no es requerido, es válido
        if (!value && !FORM_CONFIG.requiredFields.includes(fieldName)) {
            return true;
        }

        // Validar longitud mínima
        if (validation.minLength && value.length < validation.minLength) {
            this.showFieldError(field, validation.message);
            return false;
        }

        // Validar longitud máxima
        if (validation.maxLength && value.length > validation.maxLength) {
            this.showFieldError(field, validation.message);
            return false;
        }

        // Validar patrón
        if (validation.pattern && !validation.pattern.test(value)) {
            this.showFieldError(field, validation.message);
            return false;
        }

        // Validación específica para email
        if (fieldName === 'email' && !Utils.isValidEmail(value)) {
            this.showFieldError(field, validation.message);
            return false;
        }

        return true;
    }

    showFieldError(field, message) {
        field.classList.add('error');

        // Remover mensaje de error existente
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }

        // Crear nuevo mensaje de error
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: var(--error-color);
            font-size: 0.875rem;
            margin-top: 0.25rem;
            display: flex;
            align-items: center;
            gap: 0.25rem;
        `;

        field.parentNode.appendChild(errorDiv);
    }

    clearFieldError(field) {
        field.classList.remove('error');
        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    validateForm() {
        let isValid = true;
        const inputs = this.form.querySelectorAll('input, textarea, select');

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    checkSpamProtection() {
        // Verificar honeypot
        const honeypot = this.form.querySelector('input[name="honeypot"]');
        if (honeypot && honeypot.value) {
            return false;
        }

        // Verificar tiempo mínimo (3 segundos)
        const timeSpent = Date.now() - this.formLoadTime;
        if (timeSpent < 3000) {
            return false;
        }

        return true;
    }

    async handleSubmit() {
        if (this.isSubmitting) return;

        // Validar formulario
        if (!this.validateForm()) {
            this.showMessage(FORM_CONFIG.messages.validationError, 'error');
            return;
        }

        // Verificar protección anti-spam
        if (!this.checkSpamProtection()) {
            this.showMessage(FORM_CONFIG.messages.spamDetected, 'error');
            return;
        }

        this.setSubmittingState(true);

        try {
            const formData = this.getFormData();
            await this.submitForm(formData);

            this.showMessage(FORM_CONFIG.messages.success, 'success');
            this.resetForm();

            // Opcional: redirigir a WhatsApp después del envío exitoso
            setTimeout(() => {
                this.offerWhatsAppContact(formData);
            }, 2000);

        } catch (error) {
            console.error('Error al enviar formulario:', error);

            if (error.name === 'NetworkError' || !navigator.onLine) {
                this.showMessage(FORM_CONFIG.messages.networkError, 'error');
            } else {
                this.showMessage(FORM_CONFIG.messages.error, 'error');
            }
        } finally {
            this.setSubmittingState(false);
        }
    }

    getFormData() {
        const formData = new FormData(this.form);
        const data = {};

        for (let [key, value] of formData.entries()) {
            if (key !== 'honeypot') { // Excluir honeypot
                data[key] = value;
            }
        }

        // Agregar información adicional
        data.timestamp = new Date().toISOString();
        data.page = window.location.href;
        data.userAgent = navigator.userAgent;

        return data;
    }

    async submitForm(data) {
        // Método 1: FormSubmit (recomendado)
        if (FORM_CONFIG.emailServiceURL.includes('formsubmit.co')) {
            return this.submitToFormSubmit(data);
        }

        // Método 2: Formspree
        if (FORM_CONFIG.emailServiceURL.includes('formspree.io')) {
            return this.submitToFormspree(data);
        }

        // Método 3: Endpoint personalizado
        return this.submitToCustomEndpoint(data);
    }

    async submitToFormSubmit(data) {
        const formData = new FormData();

        // Campos específicos de FormSubmit
        formData.append('_subject', `Nuevo mensaje desde DwinTech Cloud - ${data.name}`);
        formData.append('_captcha', 'false');
        formData.append('_template', 'box');
        formData.append('_next', window.location.href + '?submitted=true');

        // Datos del formulario
        Object.keys(data).forEach(key => {
            formData.append(key, data[key]);
        });

        const response = await fetch(FORM_CONFIG.emailServiceURL, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return response.json();
    }

    async submitToFormspree(data) {
        const response = await fetch(FORM_CONFIG.emailServiceURL, {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return response.json();
    }

    async submitToCustomEndpoint(data) {
        // Para endpoint personalizado (PHP, Node.js, etc.)
        const response = await fetch(FORM_CONFIG.emailServiceURL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return response.json();
    }

    setSubmittingState(isSubmitting) {
        this.isSubmitting = isSubmitting;

        if (!this.submitBtn) return;

        const btnText = this.submitBtn.querySelector('.btn-text');
        const btnLoading = this.submitBtn.querySelector('.btn-loading');

        if (isSubmitting) {
            this.submitBtn.disabled = true;
            this.submitBtn.classList.add('btn-loading');
            if (btnText) btnText.style.display = 'none';
            if (btnLoading) btnLoading.style.display = 'flex';
        } else {
            this.submitBtn.disabled = false;
            this.submitBtn.classList.remove('btn-loading');
            if (btnText) btnText.style.display = 'flex';
            if (btnLoading) btnLoading.style.display = 'none';
        }
    }

    showMessage(message, type) {
        if (!this.messageContainer) return;

        this.messageContainer.className = `form-message ${type}`;
        this.messageContainer.textContent = message;
        this.messageContainer.style.display = 'block';

        // Auto-ocultar después de 8 segundos
        setTimeout(() => {
            this.messageContainer.style.display = 'none';
        }, 8000);

        // Scroll al mensaje
        this.messageContainer.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        });
    }

    resetForm() {
        this.form.reset();

        // Limpiar errores
        const inputs = this.form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            this.clearFieldError(input);
        });

        // Actualizar contador de caracteres
        const messageField = this.form.querySelector('#message');
        if (messageField) {
            const counter = messageField.parentNode.querySelector('.character-counter');
            if (counter) {
                counter.textContent = `${FORM_CONFIG.validations.message.maxLength} caracteres restantes`;
                counter.style.color = 'var(--gray-500)';
            }
        }
    }

    offerWhatsAppContact(formData) {
        // Crear mensaje personalizado para WhatsApp basado en el formulario
        let whatsappMessage = `Hola! Acabo de enviar un mensaje desde dwintech.cloud.\n\n`;
        whatsappMessage += `Mi nombre es ${formData.name}`;

        if (formData.company) {
            whatsappMessage += ` de ${formData.company}`;
        }

        if (formData.service) {
            const serviceNames = {
                'web-development': 'Desarrollo Web & Mobile',
                'enterprise-systems': 'Sistemas Empresariales',
                'dte-signer': 'Firmador Electrónico DTE',
                'apis-integrations': 'APIs & Integraciones',
                'consulting': 'Consultoría de Arquitectura',
                'support': 'Soporte & Mantenimiento'
            };
            whatsappMessage += `.\n\nEstoy interesado en: ${serviceNames[formData.service] || formData.service}`;
        }

        whatsappMessage += `.\n\n¿Podemos conversar más detalles?`;

        // Mostrar opción de WhatsApp
        Utils.showNotification(
            `¿Quieres conversar directamente? <a href="${Utils.createWhatsAppUrl(whatsappMessage)}" target="_blank" style="color: white; text-decoration: underline;">Contáctame por WhatsApp</a>`,
            'info',
            10000
        );
    }
}

// ===== VALIDADOR DE EMAIL AVANZADO =====
class EmailValidator {
    constructor() {
        this.disposableEmails = [
            '10minutemail.com', 'tempmail.org', 'guerrillamail.com',
            'mailinator.com', 'yopmail.com', 'throwaway.email'
        ];
    }

    isDisposableEmail(email) {
        const domain = email.split('@')[1]?.toLowerCase();
        return this.disposableEmails.includes(domain);
    }

    async checkEmailExistence(email) {
        // Esta función requeriría un servicio backend
        // Por ahora, solo validamos el formato
        return Utils.isValidEmail(email);
    }
}

// ===== ANALYTICS DEL FORMULARIO =====
class FormAnalytics {
    constructor() {
        this.events = [];
    }

    trackEvent(action, field = null, value = null) {
        const event = {
            timestamp: Date.now(),
            action: action,
            field: field,
            value: value,
            page: window.location.pathname
        };

        this.events.push(event);

        // En producción, enviar a Google Analytics o similar
        if (typeof gtag !== 'undefined') {
            gtag('event', action, {
                'event_category': 'Contact Form',
                'event_label': field
            });
        }

        console.log('Form Analytics:', event);
    }

    getFormInsights() {
        return {
            totalEvents: this.events.length,
            formStarts: this.events.filter(e => e.action === 'form_start').length,
            formSubmissions: this.events.filter(e => e.action === 'form_submit').length,
            fieldInteractions: this.events.filter(e => e.action === 'field_focus').length
        };
    }
}

// ===== FUNCIONES AUXILIARES ESPECÍFICAS DEL FORMULARIO =====
const FormUtils = {
    // Formatear datos del formulario para email
    formatFormDataForEmail(data) {
        let html = '<h2>Nuevo mensaje desde DwinTech Cloud</h2>';

        html += `<p><strong>Nombre:</strong> ${data.name}</p>`;
        html += `<p><strong>Email:</strong> ${data.email}</p>`;

        if (data.phone) {
            html += `<p><strong>Teléfono:</strong> ${data.phone}</p>`;
        }

        if (data.company) {
            html += `<p><strong>Empresa:</strong> ${data.company}</p>`;
        }

        if (data.service) {
            html += `<p><strong>Servicio de interés:</strong> ${data.service}</p>`;
        }

        html += `<p><strong>Mensaje:</strong></p>`;
        html += `<p>${data.message.replace(/\n/g, '<br>')}</p>`;

        html += `<hr>`;
        html += `<p><small>Enviado el: ${new Date(data.timestamp).toLocaleString('es-SV')}</small></p>`;
        html += `<p><small>Desde: ${data.page}</small></p>`;

        return html;
    },

    // Sanitizar entrada del usuario
    sanitizeInput(input) {
        const div = document.createElement('div');
        div.textContent = input;
        return div.innerHTML;
    },

    // Detectar idioma del formulario
    detectLanguage(text) {
        // Básico: detectar si contiene caracteres en español
        const spanishPattern = /[ñáéíóúü]/i;
        return spanishPattern.test(text) ? 'es' : 'en';
    }
};

// ===== INICIALIZACIÓN DEL FORMULARIO =====
document.addEventListener('DOMContentLoaded', function () {
    // Inicializar manejador del formulario
    window.contactFormHandler = new ContactFormHandler();

    // Inicializar analytics si está disponible
    if (typeof FormAnalytics !== 'undefined') {
        window.formAnalytics = new FormAnalytics();

        // Trackear inicio de formulario
        const form = document.getElementById('contact-form');
        if (form) {
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                input.addEventListener('focus', () => {
                    window.formAnalytics.trackEvent('field_focus', input.name);
                }, { once: true });
            });
        }
    }

    console.log('📝 Form handler inicializado correctamente');
});

// ===== EXPORT PARA TESTING =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ContactFormHandler,
        EmailValidator,
        FormAnalytics,
        FormUtils,
        FORM_CONFIG
    };
}